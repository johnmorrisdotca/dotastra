---
title: How it is drawn and built
section: explanation
order: 3
description: Centre lines in a file, stroked into outlines and written as TTF and WOFF2.
---

## Centre lines

The drawing of every character in every style is in [moji-editor/centre-lines.json](../../moji-editor/centre-lines.json). A bar is a line with a thickness, and a dot is a filled circle. The build gives each bar its thickness, cuts its ends where the drawing says so and writes the outline.

The font has 1000 units to the em, and every letter is 700 units high. The pairs of letters that stand closer together are in [sources/kerning.json](../../sources/kerning.json).

## Build it

You need Python 3.12, Node 24 and pnpm.

```sh
git clone https://github.com/johnmorrisdotca/dotastra.git
cd dotastra
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
pnpm install
pnpm build
pnpm check
```

`pnpm build` writes the 36 files in `fonts/` and the files made from them. Never edit those by hand. `pnpm check` looks at names, coverage, metrics and the package contents, and holds every style to the [design rules](../design-rules.md): how many bars and dots a character has, the distance from a dot to its bar, and that bolder takes more space.

## In Moji Editor

[Moji Editor](https://github.com/johnmorrisdotca/moji-editor) opens this folder and shows the centre lines. **Do not edit C, G, K, P or R there yet.** Their open ends are cut upright, and the editor does not know that cut, so saving one of them loses it.

A character changes only after its designer has chosen it from a picture. The [contributing guide](../../CONTRIBUTING.md) has that rule.
