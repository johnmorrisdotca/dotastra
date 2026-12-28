// Builds the demo for GitHub Pages into ./site: the pages inside the family's header and footer, the fonts as they are in fonts/,
// and the builder from builder.html, so the offline builder and the one on the site are the same page.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";
import { build } from "esbuild";
import { buildFamilyParts } from "@johnmorrisdotca/kazoku-ui/family-style";
import { FAMILY_SCRIPT, familyFooter, familyHead, familyHeader, familyUnreviewed, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";

import { ASANOVA, CREDITS, EDITOR, MICROMA, PAGES, REPO, SAMPLE, SITE, WEIGHTS, WORDS } from "../demo/words.mjs";

const root = resolve(import.meta.dirname, "..");
const at = (...parts) => join(root, ...parts);
const read = (path) => readFileSync(at(path), "utf8");
const pkg = JSON.parse(read("package.json"));
const id = "dotastra";

rmSync(at("site"), { recursive: true, force: true });
mkdirSync(at("site"), { recursive: true });
for (const file of ["fonts", "index.css", "nova.css", "roma.css", "metadata.json", "OFL.txt", "builder-data.js", "type-save.js"]) cpSync(at(file), at("site", file), { recursive: true });
for (const file of ["demo.css", "builder.css", "embed.css"]) cpSync(at("demo", file), at("site", file));
cpSync(at("docs/images/thumbnail.png"), at("site/thumbnail.png"));

// Every style on one sheet: a row for each weight, a column for each family.
const styles = `<table class="styles"><thead><tr><th scope="col" data-say="weight"></th><th scope="col">Dotastra Nova</th><th scope="col">Dotastra Roma</th></tr></thead><tbody>${Object.entries(WEIGHTS)
  .map(([weight, name]) => `<tr><th scope="row">${weight}<span>${name}</span></th>${["Nova", "Roma"].map((family) => `<td style="font: ${weight} 1em 'Dotastra ${family}'">${SAMPLE}</td>`).join("")}</tr>`)
  .join("")}</tbody></table>`;

const release = `${REPO}/releases/download/v${pkg.version}`;
const embedPage = `embed.html?text=${encodeURIComponent(SAMPLE)}&paper=fffdf5`;
const values = { EMBED: embedPage.replaceAll("&", "&amp;"), ZIP: `${release}/Dotastra-${pkg.version}.zip`, RELEASE: `${REPO}/releases/latest`, ASANOVA, MICROMA, EDITOR };

const LINKS = [
  { href: "./", say: "pageDemo", also: ["index"] },
  { href: "builder.html", say: "pageBuilder", also: ["builder"] },
  { href: embedPage, say: "pageEmbed", group: "resources" },
  { href: "docs/", say: "pageDocs", group: "resources" },
  { href: EDITOR, say: "pageEditor", group: "resources" },
];

// The English is written into the built page, so it reads before any script runs.
const withWords = (html) => html.replace(/(<(\w+)\b[^>]*\bdata-say="(\w+)"[^>]*>)(<\/\2>)/g, (whole, open, tag, key, close) => (WORDS.en[key] === undefined ? whole : `${open}${WORDS.en[key].replace(/&/g, "&amp;").replace(/</g, "&lt;")}${close}`));
// A heading is in both languages whichever one the page is in, as the family's READMEs write theirs: English / 日本語.
const withHeadings = (html) => html.replace(/(<(h[23])\b[^>]*?) data-heading="(\w+)"([^>]*>)(<\/\2>)/g, (_, open, tag, key, rest, close) => `${open}${rest}<span lang="en">${WORDS.en[key]}</span> / <span lang="ja">${WORDS.ja[key]}</span>${close}`);

function page(name, source) {
  const texts = PAGES[name];
  const head = familyHead({ id, title: `${texts.en.name}: ${texts.en.what}`, description: texts.en.description });
  const social = `<meta property="og:image" content="${SITE}thumbnail.png" />`;
  const cards = process.env.FAMILY_CARDS;
  const whole = source.includes("<!--family:tabs-->") ? withFamilyTabs(source, { id, docs: "docs/", cards }) : source;
  return withHeadings(withWords(
    whole
      .replace("{{STYLES}}", () => styles)
      .replace("<!--family:head-->", () => `${head}\n    ${social}`)
      .replace("<!--family:header-->", () => familyHeader({ id, links: LINKS, current: name }))
      .replace("<!--frame:header-->", () => pageHeaderHtml(texts, { meta: true }))
      .replace("<!--frame:credits-->", () => pageCreditsHtml(CREDITS, { href: "OFL.txt" }))
      .replace("<!--family:unreviewed-->", () => familyUnreviewed({ id }))
      .replace("<!--family:footer-->", () => familyFooter({ id, credits: CREDITS.en, creditsJa: CREDITS.ja, creditsHref: `${REPO}/blob/main/OFL.txt`, cards }))
      .replace("<!--family:script-->", () => `<script>${FAMILY_SCRIPT}</script>`),
  )).replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
}

// The builder: builder.html's own styles, held to its own box, and its own words split so one language shows at a time.
const offline = read("builder.html");
const between = (start, end) => {
  const from = offline.indexOf(start);
  const to = offline.indexOf(end, from + start.length);
  if (from < 0 || to < 0) throw new Error(`builder.html has no ${start} … ${end}`);
  return offline.slice(from + start.length, to);
};
const oneLanguage = (text) =>
  text
    .replace(/([^<>'"/\n]+?) \/ <span(?: class="ui")? lang="ja">([^<]*)<\/span>/g, '<span data-l="en">$1</span><span data-l="ja" lang="ja">$2</span>')
    .replace(/>([^<>\n]+)<br><span lang="ja">([^<]*)<\/span>/g, '><span data-l="en">$1</span><span data-l="ja" lang="ja">$2</span>');
// The builder's markup wears the family's buttons, trays and fields here; demo/builder.css lays it out. builder.html keeps its own look.
const family = (markup) => {
  const swap = (find, put) => {
    if (!find.test(markup)) throw new Error(`builder.html has nothing like ${find}`);
    markup = markup.replace(find, put);
  };
  swap(/<(div|span) class="row( weights)?"(?=[^>]*data-key="(?:family|weight|kern|align|scale|tab)")/g, '<$1 class="row fam-seg$2"');
  swap(/<button type="button" id="(svg)"/, '<button type="button" class="fam-button" data-primary="true" id="$1"');
  swap(/<button type="button" id="(png|pdf|copy|again)"/g, '<button type="button" class="fam-button" id="$1"');
  swap(/<button type="button" id="(\w+-reset)"/g, '<button type="button" class="fam-button bld-reset" id="$1"');
  swap(/<a class="file"/g, '<a class="fam-button"');
  swap(/<textarea id="text"/, '<textarea class="fam-field" id="text"');
  swap(/<input type="number"/g, '<input class="fam-field" type="number"');
  return markup;
};
const bare = 'const query = new URLSearchParams();';
if (!offline.includes(bare)) throw new Error("builder.html no longer builds its address the way the site expects");
const script = oneLanguage(between('<script src="builder-data.js"></script>\n<script>', "</script>")).replace(
  bare,
  'const query = new URLSearchParams([...new URLSearchParams(location.search)].filter(([key]) => ["lang", "theme", "cloth", "help"].includes(key)));',
);
const builder = page("builder", read("demo/builder.html"))
  .replace("<!--builder:main-->", () => `<div class="dot-builder fam-panels"><div class="dot-main">${oneLanguage(family(between("<main>", "</main>")))}</div><p class="fam-fine">Dotastra <span id="version"></span></p></div>`)
  .replace("<!--builder:script-->", () => `<script src="type-save.js"></script>\n    <script src="builder-data.js"></script>\n    <script>${script}</script>`);

writeFileSync(at("site/index.html"), page("index", read("demo/index.html")));
writeFileSync(at("site/builder.html"), builder);
writeFileSync(at("site/embed.html"), read("demo/embed.html").replace("<!--frame:credits-->", () => pageCreditsHtml(CREDITS, { embed: true, href: REPO })));

await build({
  entryPoints: [at("demo/demo.js"), at("demo/builder-page.js"), at("demo/embed.js")],
  bundle: true,
  format: "esm",
  minify: true,
  outdir: at("site"),
  define: { __VERSION__: JSON.stringify(pkg.version) },
  logLevel: "silent",
});
await buildFamilyParts(at("site"), root);
console.log("site built");
