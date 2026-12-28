import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// CC and PP are kerned pairs; the 11 characters are 11 drawings.
const WORDS = "CC PP\nDOTS 26x";
const LETTERS = 11;

const open = async (page, lang = "en") => {
  await page.goto(`./?lang=${lang}`);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
};
const saved = async (page, button) => {
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  return { name: download.suggestedFilename(), bytes: await readFile(await download.path()) };
};
const buttonOf = (page, family, kind) => page.locator(`.type-line[data-family="${family}"] [data-save="${kind}"]`);
const corner = (page, bytes) =>
  page.evaluate(async (base64) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
    const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext("2d");
    context.drawImage(bitmap, 0, 0);
    return [...context.getImageData(0, 0, 1, 1).data];
  }, bytes.toString("base64"));
const svgSize = (svg) => [...svg.matchAll(/<svg[^>]*? width="([\d.]+)" height="([\d.]+)"/g)][0].slice(1).map(Number);

test("a line is saved as SVG, PNG and PDF in its own family and weight, and again without the network", async ({ page }) => {
  await open(page);
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.getByTestId("type-nova").fill(WORDS);
  await page.locator('[data-weights="stage"] [data-value="300"]').click();

  const svg = await saved(page, buttonOf(page, "nova", "svg"));
  expect(svg.name).toBe("dotastra-nova-300-cc-pp-dots-26x.svg");
  const source = svg.bytes.toString("utf8");
  expect(source).toContain(`<title>${WORDS}</title>`);
  expect(source.match(/<path /g)).toHaveLength(LETTERS);
  expect(source).not.toContain("<text");
  await expect(page.getByTestId("saved-nova")).toHaveText("Saved");
  await expect(page.getByTestId("saved-roma")).toHaveText("");

  await page.context().setOffline(true);
  const png = await saved(page, buttonOf(page, "nova", "png"));
  expect([png.bytes.readUInt32BE(16), png.bytes.readUInt32BE(20)]).toEqual(svgSize(source).map((side) => Math.ceil(side * 2)));
  expect(await corner(page, png.bytes)).toEqual([255, 253, 245, 255]);

  const pdf = (await saved(page, buttonOf(page, "nova", "pdf"))).bytes.toString("latin1");
  expect(pdf.startsWith("%PDF-1.7\n")).toBe(true);
  expect(pdf.match(/\nf Q/g)).toHaveLength(LETTERS);
  expect(pdf).not.toMatch(/\/(Font|Image|XObject)\b/);

  const roma = await saved(page, buttonOf(page, "roma", "svg"));
  expect(roma.name).toBe("dotastra-roma-300-cc-pp-dots-26x.svg");
  expect(svgSize(roma.bytes.toString("utf8"))[0]).toBeGreaterThan(svgSize(source)[0]);
  expect(requests.filter((url) => url.endsWith("builder-data.js"))).toHaveLength(1);
});

test("kana are saved as drawings", async ({ page }) => {
  await open(page);
  await page.getByTestId("type-nova").fill("さくら");
  const svg = (await saved(page, buttonOf(page, "nova", "svg"))).bytes.toString("utf8");
  expect(svg.match(/<path /g)).toHaveLength(3);
  expect(svg).not.toContain("<text");
});

test("the saved words are as wide as the browser sets them", async ({ page }) => {
  await open(page);
  await page.getByTestId("type-nova").fill("PP CC DOTASTRA");
  const svg = (await saved(page, buttonOf(page, "nova", "svg"))).bytes.toString("utf8");
  const shown = await page.evaluate(() => {
    const size = Number(document.getElementById("size").value);
    const context = document.createElement("canvas").getContext("2d");
    // At 1000px a font unit is a pixel, so no system rounds the widths of the letters.
    context.font = '700 1000px "Dotastra Nova"';
    return (context.measureText("PP CC DOTASTRA").width * size) / 1000 + 0.2 * size;
  });
  // A box too narrow for the words breaks them, and so does the file.
  const lines = new Set([...svg.matchAll(/translate\([\d.]+ ([\d.]+)\)/g)].map((match) => match[1])).size;
  if (lines === 1) expect(Math.abs(svgSize(svg)[0] - shown)).toBeLessThan(1);
  else expect(svgSize(svg)[0]).toBeLessThan(shown);
});

test("dark paper and no paper reach the file, in Japanese, and nothing moves", async ({ page }) => {
  await open(page, "ja");
  await page.getByTestId("type-nova").fill(WORDS);
  const places = () => page.evaluate(() => ["#type-nova", "#type-roma", "#characters"].map((one) => { const box = document.querySelector(one).getBoundingClientRect(); return [box.x, box.y + scrollY, box.width, box.height].map(Math.round).join(" "); }));
  const before = await places();
  const paper = (name) => page.locator("[data-choice=paper]").getByRole("button", { name, exact: true }).click();
  await paper("暗い");
  expect(await corner(page, (await saved(page, buttonOf(page, "nova", "png"))).bytes)).toEqual([16, 29, 41, 255]);
  await expect(page.getByTestId("saved-nova")).toHaveText("保存しました");
  expect(await places()).toEqual(before);
  await paper("なし");
  expect((await corner(page, (await saved(page, buttonOf(page, "nova", "png"))).bytes))[3]).toBe(0);
  expect((await saved(page, buttonOf(page, "nova", "svg"))).bytes.toString("utf8")).not.toContain("<rect");
  expect(await places()).toEqual(before);
  expect((await new AxeBuilder({ page }).analyze()).violations.map((one) => one.id)).toEqual([]);
});

test("the save buttons fit, are off for an empty box, and a missing character is left out", async ({ page, isMobile }) => {
  await open(page);
  for (const button of await page.locator("[data-save]").all()) {
    await expect(button).toBeInViewport();
    if (isMobile) expect((await button.boundingBox()).height).toBeGreaterThanOrEqual(44);
  }
  await page.getByTestId("type-nova").fill("  ");
  await expect(buttonOf(page, "nova", "png")).toBeDisabled();
  await page.getByTestId("type-nova").fill("A!");
  await expect(page.getByTestId("missing")).toContainText("saved files leave it out: !");
  expect((await saved(page, buttonOf(page, "nova", "svg"))).bytes.toString("utf8").match(/<path /g)).toHaveLength(1);
});

test("the builder works from a folder, with no server, in any style", async ({ page }) => {
  await page.goto(pathToFileURL(resolve(import.meta.dirname, "../builder.html")).href);
  await page.locator('[data-key="family"] [data-value="roma"]').click();
  await page.locator('[data-key="weight"] [data-value="900"]').click();
  await expect(page.locator("#ttf")).toHaveAttribute("href", "fonts/DotastraRoma-Black.ttf");
  const pdf = await saved(page, page.locator("#pdf"));
  expect(pdf.name).toBe("dotastra-roma-900-dotastra-nova-roma.pdf");
  expect(pdf.bytes.toString("latin1").startsWith("%PDF-1.7")).toBe(true);
  expect((await saved(page, page.locator("#png"))).name).toBe("dotastra-roma-900-dotastra-nova-roma-2x.png");
});
