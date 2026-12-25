---
title: Bundlers
section: how-to
order: 4
description: Import the stylesheet with Vite, webpack or esbuild.
---

Install the package first.

```sh
npm install @johnmorrisdotca/dotastra
```

The package is CSS and font files. It has no JavaScript to run and no dependencies. Importing it registers the fonts; your own CSS decides where to use them.

## Vite

Vite needs no setting. Import the package in your script:

```js no-check
import "@johnmorrisdotca/dotastra";
import "./style.css";
```

```css
h1,
p {
  font-family: "Dotastra Nova", sans-serif;
  font-weight: 700;
  font-synthesis: none;
}

p {
  font-family: "Dotastra Roma", sans-serif;
  font-weight: 400;
}
```

## webpack

webpack needs `style-loader` and `css-loader` for the stylesheet, and an asset rule for the fonts.

```js no-check
import { fileURLToPath } from "node:url";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

export default {
  mode: "production",
  entry: here("./src/index.js"),
  output: { path: here("./dist"), filename: "main.js", publicPath: "dist/" },
  module: {
    rules: [
      { test: /\.css$/, use: ["style-loader", "css-loader"] },
      { test: /\.woff2$/, type: "asset/resource" },
    ],
  },
};
```

```js no-check
import "@johnmorrisdotca/dotastra";

document.body.innerHTML = `
  <h1 style="font: 700 3rem 'Dotastra Nova', sans-serif">DOTASTRA</h1>
  <p style="font: 400 1.5rem 'Dotastra Roma', sans-serif">BARS AND DOTS 2026</p>
`;
```

## An ES module that draws on a canvas

A canvas does not wait for a font. Load the styles you need before you measure or draw. This example is bundled with esbuild, with the `file` loader for `.woff2`, and the page links the stylesheet esbuild writes.

```js no-check
import "@johnmorrisdotca/dotastra";

// Wait for the fonts before measuring text or drawing on a canvas.
await document.fonts.load('700 48px "Dotastra Nova"', "DOTASTRA");
await document.fonts.load('400 32px "Dotastra Roma"', "BARS AND DOTS");

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
context.font = '700 48px "Dotastra Nova"';
context.fillText("DOTASTRA", 0, 56);
context.font = '400 32px "Dotastra Roma"';
context.fillText("BARS AND DOTS", 0, 104);
```

## Facts for JavaScript

`metadata.json` and `unicode.json` are in the package too. This runs in Node:

```js no-check
import metadata from "@johnmorrisdotca/dotastra/metadata.json" with { type: "json" };
import unicode from "@johnmorrisdotca/dotastra/unicode.json" with { type: "json" };

console.log(metadata.families.join(", "), metadata.weights.length, metadata.characters);
console.log(metadata.files["Dotastra Nova"][700].woff2.path);
console.log(unicode.all.split(",")[0]);
```
