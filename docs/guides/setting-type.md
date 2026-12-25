---
title: Setting type
section: how-to
order: 7
description: Families, weights, spacing, and the letters as they were first sketched.
---

Dotastra is for short lines: names, titles, labels, puzzles and patterns.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Setting type in Dotastra</title>
<link rel="stylesheet" href="../index.css">
<style>
  .title {
    font-family: "Dotastra Nova", sans-serif;
    font-weight: 700;
    font-size: clamp(2rem, 6vw, 6rem);
    line-height: 1.3;
    font-synthesis: none;
  }

  .label {
    font-family: "Dotastra Roma", sans-serif;
    font-weight: 400;
    font-size: 1.25rem;
    line-height: 1.6;
    letter-spacing: 0.04em;
    font-synthesis: none;
  }

  .as-sketched {
    font-feature-settings: "ss01";
  }
</style>
<h1 class="title">DOTASTRA</h1>
<p class="label">BARS AND DOTS</p>
<p class="label as-sketched">BOXED IN</p>
```

## Two families

**Dotastra Nova** is as wide as Asanova. **Dotastra Roma** is as wide as Microma JP, about a quarter wider, with level bars a little thinner than the upright ones. Both have the same 36 signs, so you can mix them.

## Nine weights

Use `100` to `900`. A bolder letter takes more space than a lighter one, because the distance from a dot to its bar stays the same in every weight. So a line gets longer when you make it bolder. `font-synthesis: none` stops the browser from faking a slant.

## Spacing

The space between two letters is always wider than the gap between a bar and its own dot, so a dot is never read with the wrong letter. A little positive `letter-spacing` is safe. Avoid negative values, which bring the dots of one letter close to the next.

All ten numbers take the same space, so they line up in a list.

## The letters as first sketched

In the first sketch, D, N and X looked the same as B, F and Z. The font gives them shapes of their own. Stylistic set 1 (`ss01`, "As first sketched") types those three as they were. Text set that way can be read in more than one way.

## Say what it says

Most people cannot read the signs. Where the meaning matters, put the plain words beside them, or in a caption.
