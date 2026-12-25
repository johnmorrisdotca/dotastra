---
title: ダウンロード
section: how-to
order: 1
description: ZIP、スタイルごとのファイル、npm パッケージ、CDN のアドレス。
---

すべて無料です。現在のバージョンは 0.2.0 です。[最新リリースのページ](https://github.com/johnmorrisdotca/dotastra/releases/latest)にファイルがあります。

## ZIP

[Dotastra-0.2.0.zip](https://github.com/johnmorrisdotca/dotastra/releases/download/v0.2.0/Dotastra-0.2.0.zip) には、18のフォントの TTF と WOFF2、CSS、ライセンス、デザインのルール（英語）、`builder.html` が入っています。`builder.html` はネット接続なしで使えるページで、言葉を組んで SVG、PNG、PDF で保存できます。

## 1つのスタイルだけ

[デモページの「ダウンロード」](https://johnmorrisdotca.github.io/dotastra/?lang=ja#downloads)で、書体と太さを選びます。TTF はパソコン用、WOFF2 はウェブサイト用です。ファイル名は `DotastraNova-Regular.ttf` や `DotastraRoma-Black.woff2` のようになっています。

フォントを配るときは、[OFL.txt](https://github.com/johnmorrisdotca/dotastra/blob/main/OFL.txt) を一緒に入れてください。

## npm

パッケージ名は [@johnmorrisdotca/dotastra](https://www.npmjs.com/package/@johnmorrisdotca/dotastra) です。

```sh
npm install @johnmorrisdotca/dotastra
```

## CDN

jsDelivr は、npm のパッケージをそのまま配信します。次の CSS のアドレスで、両方の書体を使えます。

`https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dotastra@0/index.css`

片方の書体だけでよいときは、`index.css` の代わりに `nova.css` か `roma.css` を指定します。[HTML と CDN](html-and-cdn.md) をご覧ください。
