---
title: Getting started
section: tutorial
order: 1
description: Put Dotastra on a web page in a few minutes, in both families.
---

Dotastra is an alphabet made only of bars and round dots. It comes as two font families, **Dotastra Nova** and the wider **Dotastra Roma**, each in nine weights from Thin 100 to Black 900. It has A to Z, 0 to 9, the 46 basic hiragana and the space. There is no punctuation, no voiced or small kana such as が or っ, and no katakana yet. It is open source and free for commercial work ([licence](licence.md)).

## A page with a title

Save this as `dotastra.html` and open it. The `link` tag loads the fonts from the jsDelivr CDN. Nothing is installed.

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

You type ordinary letters and the font draws the signs, so search, copy and screen readers still work with the real words. Lowercase types the same signs as capitals.

## Where to go next

- Try your own words in the [demo](https://johnmorrisdotca.github.io/dotastra/).
- Learn to [read it](reading.md).
- [Download the fonts](downloads.md) and [use them on your computer](desktop.md).
- Use it from [HTML or a CDN](html-and-cdn.md), a [bundler](bundlers.md) or a [framework](frameworks.md).
- Read [setting type](setting-type.md) for weights, sizes and spacing, and [the story](design-story.md) of the alphabet.
