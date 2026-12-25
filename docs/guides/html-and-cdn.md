---
title: HTML and a CDN
section: how-to
order: 3
description: Load Dotastra with a link tag from jsDelivr, or serve the files yourself.
---

## A link tag from jsDelivr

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

`@0` follows every 0.x release. Write `@0.2.0` to stay on one version. `nova.css` or `roma.css` in place of `index.css` loads one family.

## From your own server

Copy the `fonts/` folder, `index.css` and `OFL.txt` to the same place. The stylesheet finds the fonts in `fonts/` beside it. The `preload` line is optional: it starts one download early for a title near the top of the page.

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

The stylesheet names all 18 fonts, but a browser downloads only the ones the page uses, about 1.5 KB each. It sets `font-display: swap`, so your fallback font shows until Dotastra arrives.

If the fonts are on a different address from the page, that server must send the `Access-Control-Allow-Origin` header.
