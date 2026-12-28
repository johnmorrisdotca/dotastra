// Takes the pictures of the README and the guides from the built site: pnpm screenshots. Ports 9550 to 9574 only; 9552, or DOTASTRA_PICTURES_PORT.
import { spawn } from "node:child_process";
import { join, resolve } from "node:path";
import process from "node:process";
import { chromium } from "@playwright/test";
import { KANA, WEIGHTS } from "../demo/words.mjs";

const root = resolve(import.meta.dirname, "..");
const port = Number(process.env.DOTASTRA_PICTURES_PORT ?? 9552);
const server = spawn(process.execPath, [join(root, "scripts/serve.mjs"), String(port)], { stdio: ["ignore", "pipe", "inherit"] });
await new Promise((ready, fail) => {
  server.stdout.once("data", ready);
  server.once("exit", (code) => fail(new Error(`the server stopped with ${code}`)));
});
const browser = await chromium.launch();
try {
  // The name, every character and every style, set in the fonts themselves.
  const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"];
  const drawn = {
    thumbnail: `<main style="padding:54px 60px"><p style="font:700 150px/1.2 'Dotastra Nova';color:var(--red)">DOTASTRA</p><p style="font:300 142px/1.2 'Dotastra Roma';margin-top:30px">DOTASTRA</p></main>`,
    characters: `<main style="padding:44px;display:grid;grid-template-columns:repeat(9,1fr);gap:34px 10px;text-align:center">${LETTERS.map((one) => `<div><p style="font:400 58px/1.2 'Dotastra Nova'">${one}</p><p style="font:500 20px/1.6 system-ui;opacity:.75">${one}</p></div>`).join("")}</main>`,
    kana: `<main style="padding:44px;display:grid;grid-template-columns:repeat(11,1fr);grid-template-rows:repeat(5,auto);grid-auto-flow:column;gap:30px 10px;text-align:center">${[..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもや ゆ よらりるれろわ   をん    "].map((one) => (one === " " ? "<i></i>" : `<div><p style="font:400 50px/1.2 'Dotastra Nova'">${one}</p><p style="font:500 18px/1.6 system-ui;opacity:.75">${one} ${KANA[one]}</p></div>`)).join("")}</main>`,
    styles: `<main style="padding:40px 48px;display:grid;grid-template-columns:110px 1fr 1.25fr;gap:16px 20px;align-items:center"><i></i><b>Dotastra Nova</b><b>Dotastra Roma</b>${Object.entries(WEIGHTS).map(([weight, name]) => `<span>${name}</span>${["Nova", "Roma"].map((family) => `<p style="font:${weight} 50px/1.15 'Dotastra ${family}'">DOTASTRA</p>`).join("")}`).join("")}</main>`,
  };
  for (const [name, html] of Object.entries(drawn)) {
    for (const scheme of name === "thumbnail" ? ["light", "dark"] : ["light"]) {
      const page = await browser.newPage({ viewport: { width: 1200, height: 200 }, deviceScaleFactor: name === "thumbnail" ? 1 : 1.5 });
      await page.goto(`http://127.0.0.1:${port}/embed.html`);
      const [paper, ink, red] = scheme === "dark" ? ["#101d29", "#fffdf5", "#ff6a4d"] : ["#fffdf5", "#101d29", "#d8381c"];
      await page.setContent(`<base href="http://127.0.0.1:${port}/"><link rel="stylesheet" href="index.css"><style>*{margin:0;box-sizing:border-box}body{--red:${red};background:${paper};color:${ink};font:500 17px system-ui;font-synthesis:none}</style>${html}`);
      await page.waitForLoadState("networkidle");
      await page.evaluate(() => document.fonts.ready);
      await page.locator("main").screenshot({ path: join(root, "docs/images", `${name}${scheme === "dark" ? "-dark" : ""}.png`) });
      await page.close();
    }
  }
  for (const [name, viewport, scale] of [["demo-desk", { width: 1280, height: 860 }, 1], ["demo-phone", { width: 390, height: 844 }, 2]]) {
    for (const scheme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport, deviceScaleFactor: scale, colorScheme: scheme });
      await page.goto(`http://127.0.0.1:${port}/?lang=en`);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle");
      await page.screenshot({ path: join(root, "docs/images", `${name}${scheme === "dark" ? "-dark" : ""}.png`) });
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.kill();
}
