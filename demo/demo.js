import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { embedCode, embedQuery, FAMILIES, START } from "./embed-code.mjs";
import { CREDITS, KANA, SAMPLES, WEIGHTS, WORDS } from "./words.mjs";

const version = __VERSION__;
const byId = (id) => document.getElementById(id);
const SETS = { letters: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"], kana: Object.keys(KANA) };
const CHARACTERS = Object.values(SETS).flat();
const known = new Set([...CHARACTERS, ..."abcdefghijklmnopqrstuvwxyz"]);

const element = (tag, properties = {}) => Object.assign(document.createElement(tag), properties);
const pressed = (group, value) => {
  for (const button of group.querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.value === value));
};
const choice = (name, chosen) => {
  const group = document.querySelector(`[data-choice="${name}"]`);
  group.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button === null) return;
    pressed(group, button.dataset.value);
    chosen(button.dataset.value);
  });
  return group;
};

// The nine weights, as one row of buttons wherever a weight is chosen.
const weights = (node, start, chosen) => {
  for (const [value, name] of Object.entries(WEIGHTS)) {
    const button = element("button", { type: "button", textContent: value, title: name });
    button.dataset.value = value;
    button.setAttribute("aria-label", `${name} ${value}`);
    button.addEventListener("click", () => {
      pressed(node, value);
      chosen(value);
    });
    node.append(button);
  }
  pressed(node, start);
  return node;
};
const weightsOf = (name, start, chosen) => weights(document.querySelector(`[data-weights="${name}"]`), start, chosen);

// The first screen: two editable lines of big type that hold the same words.
const boxes = [byId("type-nova"), byId("type-roma")];
const size = byId("size");
const spacing = byId("spacing");
const startSize = window.matchMedia("(max-width: 640px)").matches ? 32 : 80;
const startWeight = "700";
let weight = startWeight;
let touched = false;

function settings() {
  byId("size-out").textContent = `${size.value} px`;
  byId("spacing-out").textContent = `${spacing.value}/1000 em`;
  byId("typing").style.setProperty("--size", `${size.value}px`);
  byId("typing").style.setProperty("--spacing", `${spacing.value / 1000}em`);
  byId("typing").style.setProperty("--weight", weight);
  for (const name of document.querySelectorAll(".weight-now")) name.textContent = `${WEIGHTS[weight]} ${weight}`;
  byId("reset").disabled = !touched;
  for (const status of document.querySelectorAll(".saved")) status.textContent = "";
}
function write(text, from) {
  for (const box of boxes) if (box !== from) box.value = text;
  byId("says").textContent = text.trim().replace(/\s+/g, " ").toUpperCase();
  const missing = [...new Set(text.normalize("NFC"))].filter((c) => !known.has(c) && !/\s/.test(c));
  byId("missing").textContent = missing.length === 0 ? "" : `${language.word("missing")} ${missing.join(" ")}`;
  const empty = ![...text.normalize("NFC")].some((c) => known.has(c) && !/\s/.test(c));
  for (const button of document.querySelectorAll("[data-save]")) button.disabled = empty;
}
for (const box of boxes) box.addEventListener("input", () => { touched = true; write(box.value, box); settings(); });
for (const range of [size, spacing]) range.addEventListener("input", () => { touched = true; settings(); });
const stageWeights = weightsOf("stage", startWeight, (value) => { weight = value; touched = true; settings(); });
const show = choice("show", (value) => {
  touched = true;
  for (const box of boxes) box.parentElement.hidden = value !== "both" && box.parentElement.dataset.family !== value;
  settings();
});

const dark = window.matchMedia("(prefers-color-scheme: dark)");
const themeIsDark = () => (document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : dark.matches);
let paper = "";
const paperGroup = choice("paper", (value) => { paper = value; touched = true; drawPaper(); settings(); });
function drawPaper() {
  byId("typing").dataset.paper = paper || (themeIsDark() ? "dark" : "light");
  pressed(paperGroup, byId("typing").dataset.paper);
}
dark.addEventListener("change", drawPaper);
new MutationObserver(drawPaper).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

for (const [key, text] of Object.entries(SAMPLES)) {
  const button = element("button", { type: "button", className: "fam-button" });
  button.dataset.say = key;
  button.addEventListener("click", () => { touched = true; write(text); settings(); });
  byId("samples").append(button);
}
function reset() {
  size.value = String(startSize);
  spacing.value = "0";
  paper = "";
  touched = false;
  weight = startWeight;
  pressed(stageWeights, weight);
  pressed(show, "both");
  for (const box of boxes) box.parentElement.hidden = false;
  write(SAMPLES.sampleName);
  drawPaper();
  settings();
}
byId("reset").addEventListener("click", reset);

// Saving a line: the words as the box breaks them, in its weight, size, spacing and colours.
function screenLines(box) {
  const style = getComputedStyle(box);
  const mirror = element("div", { textContent: box.value });
  for (const name of ["font", "letterSpacing", "fontKerning", "textRendering"]) mirror.style[name] = style[name];
  Object.assign(mirror.style, { position: "absolute", visibility: "hidden", whiteSpace: "pre-wrap", overflowWrap: "break-word", width: `${box.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight)}px` });
  box.after(mirror);
  const range = document.createRange();
  let lines = "";
  let at = 0;
  let top;
  for (const c of box.value) {
    range.setStart(mirror.firstChild, at);
    at += c.length;
    range.setEnd(mirror.firstChild, at);
    const rect = c === "\n" ? undefined : [...range.getClientRects()].at(-1);
    if (rect && top !== undefined && rect.top > top + rect.height / 2) lines += "\n";
    top = c === "\n" ? undefined : (rect?.top ?? top);
    lines += c;
  }
  mirror.remove();
  return lines;
}
// The outlines are large, so they are fetched at the first save and kept.
let outlines;
const fetchOutlines = () =>
  (outlines ??= new Promise((done, fail) => {
    const script = element("script", { src: "builder-data.js" });
    script.onload = done;
    script.onerror = () => {
      script.remove();
      outlines = undefined;
      fail();
    };
    document.head.append(script);
  }));
async function saveLine(box, kind, status) {
  const words = box.value;
  const paperNow = byId("typing").dataset.paper;
  const look = {
    text: screenLines(box),
    family: box.parentElement.dataset.family,
    weight,
    size: Number(size.value),
    letter: Number(spacing.value),
    word: 0,
    line: 1.2,
    kern: "on",
    align: "left",
    ink: paperNow === "dark" ? "fffdf5" : "101d29",
    paper: { light: "fffdf5", dark: "101d29", none: "none" }[paperNow],
  };
  status.textContent = "";
  write(boxes[0].value);
  try {
    await fetchOutlines();
  } catch {
    byId("missing").textContent = language.word("saveFailed");
    return;
  }
  const art = compose(look);
  const blob = kind === "svg" ? new Blob([markup(art, words)], { type: "image/svg+xml" }) : kind === "pdf" ? pdf(art, words) : await picture(art, 2);
  if (blob === null) {
    byId("missing").textContent = language.word("tooLarge");
    return;
  }
  save(blob, `${saveName(look.family, look.weight, words)}.${kind}`);
  status.textContent = language.word("saved");
}
for (const button of document.querySelectorAll("[data-save]")) {
  button.addEventListener("click", () => {
    const line = button.closest(".type-line");
    saveLine(line.querySelector("textarea"), button.dataset.save, line.querySelector(".saved"));
  });
}

// The characters: each in Dotastra Nova over the letter it stands for, and the chosen one large in both families.
const grid = byId("grid");
let chosen = "A";
let charsWeight = "400";
const cells = CHARACTERS.map((character) => {
  const button = element("button", { type: "button" });
  button.dataset.character = character;
  button.append(element("span", { className: "sign", textContent: character, ariaHidden: "true" }), element("span", { className: "plain", textContent: KANA[character] ? `${character} ${KANA[character]}` : character }));
  return button;
});
grid.append(...cells);
// The kana stand as in a kana chart: a line for each first sound, and the five vowels in order along it.
let line = 0;
SETS.kana.forEach((character, i) => {
  const vowel = character === "ん" ? 0 : "aiueo".indexOf(KANA[character].at(-1));
  if (vowel === 0) line += 1;
  const cell = cells[SETS.letters.length + i];
  cell.style.setProperty("--line", line);
  cell.style.setProperty("--vowel", vowel + 1);
});
function choose(character) {
  chosen = character;
  byId("chosen-char").textContent = KANA[character] ? `${character} ${KANA[character]}` : character;
  for (const family of Object.keys(FAMILIES)) byId(`chosen-${family}`).textContent = character;
  for (const cell of cells) {
    const own = cell.dataset.character === character;
    cell.setAttribute("aria-pressed", String(own));
    cell.tabIndex = own ? 0 : -1;
  }
}
const drawCharacters = () => byId("characters").style.setProperty("--weight", charsWeight);
weightsOf("chars", charsWeight, (value) => { charsWeight = value; drawCharacters(); });
grid.addEventListener("click", (event) => {
  const cell = event.target.closest("button");
  if (cell) choose(cell.dataset.character);
});
grid.addEventListener("keydown", (event) => {
  const across = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -across, ArrowDown: across }[event.key];
  if (step === undefined) return;
  event.preventDefault();
  const shown = cells.filter((cell) => !cell.hidden);
  const from = shown.find((cell) => cell.dataset.character === chosen);
  let next = shown[Math.min(shown.length - 1, Math.max(0, shown.indexOf(from) + step))];
  if (grid.dataset.set === "kana") {
    // The chart has gaps, so the next one is the nearest on the same line in that direction.
    const [along, still] = Math.abs(step) === 1 ? ["offsetLeft", "offsetTop"] : ["offsetTop", "offsetLeft"];
    const ahead = shown.filter((cell) => cell[still] === from[still] && (cell[along] - from[along]) * step > 0);
    next = ahead.sort((a, b) => (a[along] - b[along]) * step)[0] ?? from;
  }
  choose(next.dataset.character);
  next.focus();
});

function showSet(set) {
  grid.dataset.set = set;
  for (const cell of cells) cell.hidden = !SETS[set].includes(cell.dataset.character);
  for (const rule of document.querySelectorAll("[data-rule]")) rule.hidden = rule.dataset.rule !== set;
  choose(SETS[set][0]);
}
choice("set", showSet);

// One style's files.
const file = { family: "nova", weight: "400" };
function drawFile() {
  const name = `${FAMILIES[file.family].replace(" ", "")}-${WEIGHTS[file.weight].replace(" ", "")}`;
  for (const kind of ["ttf", "woff2"]) byId(`file-${kind}`).href = `fonts/${name}.${kind}`;
  byId("file-name").textContent = `${FAMILIES[file.family]} ${WEIGHTS[file.weight]}`;
}
choice("fileFamily", (value) => { file.family = value; drawFile(); });
weightsOf("files", file.weight, (value) => { file.weight = value; drawFile(); });

// Full screen: the part of the page itself moves into the dialog, with all its controls, and goes back when it closes.
const full = byId("full");
const parts = { stage: document.querySelector("#stage > .fam-panel") };
const mark = document.createComment("");
let opened;
for (const button of document.querySelectorAll("[data-full]")) {
  button.addEventListener("click", () => {
    opened = { part: parts[button.dataset.full], button };
    full.setAttribute("aria-label", button.closest("section").querySelector("h2").textContent);
    opened.part.replaceWith(mark);
    byId("full-body").append(opened.part);
    size.max = "400";
    full.showModal();
    byId("full-body").scrollTop = 0;
  });
}
byId("full-close").addEventListener("click", () => full.close());
full.addEventListener("close", () => {
  mark.replaceWith(opened.part);
  size.max = "160";
  settings();
  opened.button.focus();
});

// How to install the font, starting with the visitor's own system.
const steps = document.querySelectorAll("[data-system]");
const system = (value) => { for (const step of steps) step.hidden = step.dataset.system !== value; };
const systems = choice("system", system);
const own = /Windows/.test(navigator.userAgent) ? "windows" : /Linux|X11|CrOS/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent) ? "linux" : "mac";
pressed(systems, own);
system(own);

// "Put it in your page": the family's embed panel, filled with the font's own code.
const panel = byId("panel");
const embed = { ...START, ink: "101d29" };
const options = element("div", { className: "embed-options" });
options.slot = "options";
const words = element("textarea", { className: "fam-field", rows: 2, value: embed.text, id: "embed-text" });
words.addEventListener("input", () => { embed.text = words.value; draw(); });
const row = (say, node) => {
  const holder = element("div", { className: "fam-row" });
  const label = element("span", { className: "fam-label" });
  label.dataset.say = say;
  node.setAttribute("data-say-label", say);
  holder.append(label, node);
  return holder;
};
const seg = (key, values) => {
  const node = element("div", { className: "fam-seg" });
  node.setAttribute("role", "group");
  for (const [value, say] of values) {
    const button = element("button", { type: "button" });
    button.dataset.value = value;
    button.dataset.say = say;
    button.addEventListener("click", () => {
      embed[key] = value;
      pressed(node, value);
      // Navy ink cannot be read on a navy background, nor white on cream.
      if (key === "paper" && value === "101d29" && embed.ink === "101d29") setInk("ffffff");
      if (key === "paper" && value === "fffdf5" && embed.ink === "ffffff") setInk("101d29");
      draw();
    });
    node.append(button);
  }
  pressed(node, embed[key]);
  return node;
};
const inks = seg("ink", [["101d29", "inkNavy"], ["e6361a", "inkRed"], ["ffffff", "inkWhite"]]);
function setInk(value) {
  embed.ink = value;
  pressed(inks, value);
}
const families = seg("family", [["nova", ""], ["roma", ""]]);
for (const button of families.children) {
  delete button.dataset.say;
  button.textContent = button.dataset.value === "nova" ? "Nova" : "Roma";
}
options.append(
  row("embedText", words),
  row("family", families),
  row("weight", weights(element("div", { className: "fam-seg weights" }), embed.weight, (value) => { embed.weight = value; draw(); })),
  row("embedInk", inks),
  row("embedPaper", seg("paper", [["", "paperNone"], ["fffdf5", "paperCream"], ["101d29", "paperNavy"]])),
);
panel.append(options);
const now = () => ({ ...embed, size: panel.size });
panel.generate = ({ kind, preview }) => embedCode(kind, now(), version, preview);
panel.preview = ({ kind }) => {
  if (kind === "iframe") return undefined;
  const picture = element("div", { textContent: embed.text });
  const current = now();
  Object.assign(picture.style, {
    font: `${current.weight} ${current.size}px/1.25 "${FAMILIES[current.family]}", sans-serif`,
    color: `#${current.ink}`,
    background: `#${current.paper || "fffdf5"}`,
    whiteSpace: "pre",
    textAlign: "center",
    padding: "16px",
  });
  // With no background of its own, white words are shown on navy so they can be seen.
  if (current.paper === "" && current.ink === "ffffff") picture.style.background = "#101d29";
  return picture;
};
function draw() {
  panel.openHref = `embed.html?${embedQuery(now())}`;
  panel.note = ({ kind }) => (kind === "iframe" ? language.word("embedNote") : "");
  panel.update();
}
panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "size") panel.openHref = `embed.html?${embedQuery(now())}`;
});

function translate(lang) {
  panel.setAttribute("lang", lang);
  byId("install-more").href = `docs/${lang === "ja" ? "ja/" : ""}guides/desktop.html`;
  const lede = panel.querySelector('[slot="lede"]') ?? panel.appendChild(Object.assign(element("p"), { slot: "lede" }));
  lede.textContent = WORDS[lang].embedLede;
  panel.credits = CREDITS[lang];
  draw();
  write(boxes[0].value);
  settings();
}
const language = window.familyLanguage({ id: "dotastra", words: WORDS, onChange: translate });
reset();
translate(language.lang);
drawCharacters();
drawFile();
showSet("letters");
