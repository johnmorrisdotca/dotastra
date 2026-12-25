---
title: バンドラー
section: how-to
order: 4
description: Vite、webpack、esbuild で CSS を読み込みます。
---

先にパッケージをインストールします。

```sh
npm install @johnmorrisdotca/dotastra
```

パッケージの中身は CSS とフォントファイルです。実行する JavaScript はなく、ほかのパッケージにも依存しません。読み込むと、フォントが登録されます。どこに使うかは、自分の CSS で指定します。

## Vite

Vite では設定は要りません。スクリプトでパッケージを読み込みます。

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

webpack では、CSS 用の `style-loader` と `css-loader`、フォント用のアセットルールが必要です。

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

## canvas に描く ES モジュール

canvas はフォントの読み込みを待ちません。文字の幅を測ったり描いたりする前に、使うスタイルを読み込みます。この例は esbuild でまとめています。`.woff2` には `file` ローダーを指定し、書き出された CSS をページからリンクしています。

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

## JavaScript で情報を読む

`metadata.json` と `unicode.json` もパッケージに入っています。次の例は Node で動きます。

```js no-check
import metadata from "@johnmorrisdotca/dotastra/metadata.json" with { type: "json" };
import unicode from "@johnmorrisdotca/dotastra/unicode.json" with { type: "json" };

console.log(metadata.families.join(", "), metadata.weights.length, metadata.characters);
console.log(metadata.files["Dotastra Nova"][700].woff2.path);
console.log(unicode.all.split(",")[0]);
```
