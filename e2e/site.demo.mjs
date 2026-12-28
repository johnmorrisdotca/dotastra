import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { KANA, SAMPLE, WEIGHTS } from "../demo/words.mjs";

const PAGES = { home: "./", letters: "./#letters", fonts: "./#more", download: "./#download", builder: "builder.html", embed: `embed.html?text=${SAMPLE}&paper=fffdf5&ink=101d29` };

const watch = (page) => {
  const problems = [];
  page.on("console", (message) => { if (message.type() === "error" || message.type() === "warning") problems.push(message.text()); });
  page.on("pageerror", (error) => problems.push(String(error)));
  page.on("response", (response) => { if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`); });
  return problems;
};
const open = async (page, path, lang) => {
  const [address, hash = ""] = path.split("#");
  await page.goto(`${address}${address.includes("?") ? "&" : "?"}lang=${lang}${hash && `#${hash}`}`);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
};

for (const [name, path] of Object.entries(PAGES)) {
  for (const lang of ["en", "ja"]) {
    for (const scheme of ["light", "dark"]) {
      test(`${name}, ${lang}, ${scheme}: no errors, no sideways scroll, axe clean`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        const problems = watch(page);
        await open(page, path, lang);
        await page.waitForLoadState("networkidle");
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
        const axe = await new AxeBuilder({ page }).analyze();
        expect(axe.violations.map((one) => `${one.id}: ${one.nodes.map((node) => node.target.join(" ")).slice(0, 4).join(", ")}`)).toEqual([]);
        expect(problems).toEqual([]);
      });
    }
  }
}

test("the first screen has the download button and type a visitor can edit and read back", async ({ page }) => {
  await open(page, "./", "en");
  const download = page.getByTestId("download");
  await expect(download).toBeInViewport();
  await expect(download).toHaveAttribute("href", /releases\/download\/v[\d.]+\/Dotastra-[\d.]+\.zip$/);
  await expect(page.getByTestId("type-nova")).toBeInViewport();
  await page.getByTestId("type-nova").fill("hello 42");
  await expect(page.getByTestId("type-roma")).toHaveValue("hello 42");
  await expect(page.getByTestId("says")).toHaveText("HELLO 42");
});

test("each line has its family, and every weight is a font of its own", async ({ page }) => {
  await open(page, "./", "en");
  const wide = {};
  for (const family of ["nova", "roma"]) {
    const box = page.getByTestId(`type-${family}`);
    await expect(box).toHaveCSS("font-family", new RegExp(`Dotastra ${family}`, "i"));
    wide[family] = [];
  }
  for (const [weight, name] of Object.entries(WEIGHTS)) {
    await page.locator(`[data-weights="stage"] [data-value="${weight}"]`).click();
    await expect(page.locator("label[for=type-nova]")).toHaveText(`Nova ${name} ${weight}`);
    for (const family of ["Nova", "Roma"]) {
      wide[family.toLowerCase()].push(await page.evaluate(async ([font, text]) => {
        await document.fonts.load(font, text);
        const context = document.createElement("canvas").getContext("2d");
        context.font = font;
        return context.measureText(text).width;
      }, [`${weight} 100px "Dotastra ${family}"`, SAMPLE]));
    }
  }
  for (const widths of Object.values(wide)) {
    expect(new Set(widths).size).toBe(9);
    expect(widths).toEqual([...widths].sort((a, b) => a - b));
  }
});

test("choosing a family moves nothing below", async ({ page }) => {
  await open(page, "./", "en");
  const top = () => page.locator("#characters").evaluate((node) => node.offsetTop);
  const before = await top();
  for (const name of ["Nova", "Roma", "Both"]) {
    await page.locator("[data-choice=show]").getByRole("button", { name }).click();
    expect(await top(), name).toBe(before);
  }
});

test("all 36 letters and numbers are there, and one is chosen by pointer and by keyboard", async ({ page }) => {
  await open(page, "./", "en");
  await page.locator("#tab-letters").click();
  const cells = page.locator("#grid button:visible");
  await expect(cells).toHaveCount(36);
  await page.locator('#grid [data-character="K"]').click();
  await expect(page.getByTestId("chosen-char")).toHaveText("K");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("chosen-char")).toHaveText("L");
  await expect(page.locator('#grid [data-character="L"]')).toBeFocused();
});

test("the 46 kana are there with their sounds, and the font has every one", async ({ page }) => {
  await open(page, "./", "en");
  await page.locator("#tab-letters").click();
  await page.locator("[data-choice=set]").getByRole("button", { name: "Kana" }).click();
  await expect(page.locator("#grid button:visible")).toHaveCount(46);
  await expect(page.getByTestId("chosen-char")).toHaveText("あ a");
  await page.locator('#grid [data-character="し"]').click();
  await expect(page.getByTestId("chosen-char")).toHaveText("し shi");
  const desk = page.viewportSize().width > 899;
  await page.keyboard.press(desk ? "ArrowDown" : "ArrowRight");
  await expect(page.getByTestId("chosen-char")).toHaveText("す su");
  await page.locator('#grid [data-character="や"]').click();
  await page.keyboard.press(desk ? "ArrowDown" : "ArrowRight");
  await expect(page.locator('#grid [data-character="ゆ"]')).toBeFocused();
  expect((await new AxeBuilder({ page }).include("#characters").analyze()).violations.map((one) => one.id)).toEqual([]);
  await page.locator("#tab-type").click();
  await page.getByTestId("type-nova").fill(Object.keys(KANA).join(""));
  await expect(page.getByTestId("missing")).toHaveText("");
  await page.getByTestId("type-nova").fill("さくらガ");
  await expect(page.getByTestId("missing")).toContainText("ガ");
});

test("every style can be downloaded by itself", async ({ page, request }) => {
  await open(page, "./", "en");
  await page.locator("#tab-download").click();
  const found = new Set();
  for (const family of ["nova", "roma"]) {
    await page.locator(`[data-choice=fileFamily] [data-value=${family}]`).click();
    for (const weight of Object.keys(WEIGHTS)) {
      await page.locator(`[data-weights="files"] [data-value="${weight}"]`).click();
      for (const kind of ["ttf", "woff2"]) found.add(await page.locator(`#file-${kind}`).getAttribute("href"));
    }
  }
  expect(found.size).toBe(36);
  for (const file of [...found, "OFL.txt", "index.css", "nova.css", "roma.css"]) expect((await request.get(file)).status(), file).toBe(200);
});

test("the builder draws the words, in one language at a time, and keeps the choices in its address", async ({ page }) => {
  await open(page, "builder.html", "ja");
  await expect(page.locator("#box svg path").first()).toBeVisible();
  await expect(page.locator(".dot-builder [data-l=en]").first()).toBeHidden();
  await page.locator("#text").fill("STARS");
  await page.locator('[data-key="family"] [data-value="roma"]').click();
  await expect(page).toHaveURL(/lang=ja/);
  await expect(page).toHaveURL(/text=STARS/);
  await expect(page).toHaveURL(/family=roma/);
});

test("the embed page draws what its address says", async ({ page }) => {
  await page.goto(`embed.html?text=${SAMPLE}&family=roma&weight=300&size=64&ink=e6361a&paper=101d29`);
  const words = page.getByTestId("words");
  await expect(words).toHaveText(SAMPLE);
  await expect(words).toHaveCSS("font-family", /Dotastra Roma/);
  await expect(words).toHaveCSS("font-size", "64px");
  await expect(words).toHaveCSS("font-weight", "300");
  await expect(words).toHaveCSS("color", "rgb(230, 54, 26)");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(16, 29, 41)");
});

test("the embed panel writes the font's code for every way a page is made", async ({ page }) => {
  await open(page, "./", "en");
  await page.locator("#tab-download").click();
  const panel = page.locator("kazoku-embed-panel");
  await panel.locator('[data-value="roma"]').click();
  for (const tab of ["HTML", "ES module", "React", "Vue", "Angular", "Svelte", "iframe"]) {
    await panel.getByRole("tab", { name: tab }).click();
    await expect(panel.locator("[part=code]")).toContainText(tab === "iframe" ? "family=roma" : "dotastra");
  }
});

test("the type fills the window with its controls, and goes back", async ({ page }) => {
  await open(page, "./", "en");
  await page.getByTestId("full-type").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const box = await dialog.boundingBox();
  expect([box.width, box.height]).toEqual([page.viewportSize().width, page.viewportSize().height]);
  expect((await new AxeBuilder({ page }).analyze()).violations.map((one) => one.id)).toEqual([]);
  await page.locator("#size").fill("300");
  await page.keyboard.press("Escape");
  await expect(page.locator("#stage > .fam-panel")).toBeVisible();
  await expect(page.getByTestId("full-type")).toBeFocused();
  await expect(page.locator("#size-out")).toHaveText("160 px");
});

test("each system shows its own install steps", async ({ page }) => {
  await open(page, "./", "en");
  await page.locator("#tab-download").click();
  for (const [system, words] of [["mac", "Font Book"], ["windows", "right-click"], ["linux", "fc-cache"]]) {
    await page.locator(`[data-choice=system] [data-value=${system}]`).click();
    await expect(page.getByTestId("steps")).toContainText(words, { useInnerText: true });
    await expect(page.locator("[data-system]:visible")).toHaveCount(1);
  }
});
