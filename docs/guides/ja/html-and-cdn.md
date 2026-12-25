---
title: HTML と CDN
section: how-to
order: 3
description: jsDelivr の link タグで Dotastra を読み込むか、自分のサーバーに置きます。
---

## jsDelivr の link タグ

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dotastra from a CDN</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/dotastra@0/index.css">
  </head>
  <body>
    <h1 style="font: 700 3rem 'Dotastra Nova', sans-serif">DOTASTRA</h1>
    <p style="font: 400 1.5rem 'Dotastra Roma', sans-serif">BARS AND DOTS 2026</p>
  </body>
</html>
```

`@0` を指定すると、0.x の新しいバージョンが自動で使われます。バージョンを固定するには `@0.2.0` と書きます。`index.css` の代わりに `nova.css` か `roma.css` を指定すると、片方の書体だけを読み込みます。

## 自分のサーバーから配る

`fonts/` フォルダー、`index.css`、`OFL.txt` を同じ場所に置きます。CSS は、隣の `fonts/` にあるフォントを読み込みます。`preload` の行はなくてもかまいません。指定すると、ページの上のほうにある見出し用のフォントを早めに読み込みます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dotastra from your own server</title>
    <link rel="preload" href="./fonts/DotastraNova-Bold.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="./index.css">
  </head>
  <body>
    <h1 style="font: 700 3rem 'Dotastra Nova', sans-serif">DOTASTRA</h1>
    <p style="font: 400 1.5rem 'Dotastra Roma', sans-serif">BARS AND DOTS 2026</p>
  </body>
</html>
```

CSS には18のフォントがすべて書いてありますが、ブラウザーは、ページで使うものだけをダウンロードします。1つあたり約 1.5 KB です。`font-display: swap` を指定しているので、Dotastra が届くまでは代わりのフォントで表示します。

ページと別のオリジン（別のドメインなど）にフォントを置く場合、そのサーバーは `Access-Control-Allow-Origin` ヘッダーを返す必要があります。
