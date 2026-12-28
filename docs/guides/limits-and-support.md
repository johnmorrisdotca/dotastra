---
title: Limits and support
section: troubleshooting
order: 1
description: What Dotastra does not do, common problems and where to ask.
---

## Limits

- **A to Z, 0 to 9, the 46 basic hiragana and the space only.** There is no punctuation, no accented letters, no voiced or small kana such as が or っ, and no katakana yet.
- **One case.** Lowercase types the same signs. The text itself stays as typed.
- **No italic and no variable font.** Each weight is a file of its own.
- **Not a secret code.** Anyone can look the letters up, so do not use it to protect anything.
- **Not for text people must read**, such as warnings or instructions.

## It shows another font

- Check that the stylesheet address opens, and that the `fonts/` folder is beside `index.css`.
- Write the family as `"Dotastra Nova"` or `"Dotastra Roma"`, with the space.
- Fonts from another address need the `Access-Control-Allow-Origin` header.
- A canvas needs the font [loaded first](bundlers.md).

## One character is an ordinary letter or sign

It is not in Dotastra, so another font drew it. Full stops, commas, hyphens and voiced kana such as が are the usual ones.

## Two words read the same

Check that `ss01` is off. It gives D, N and X the shapes of B, F and Z. See [setting type](setting-type.md).

## Ask or report

Open an [issue on GitHub](https://github.com/johnmorrisdotca/dotastra/issues). Say the character, the family and weight, the program or browser, and add a picture. For security reports see [SECURITY.md](../../SECURITY.md).
