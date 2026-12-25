---
title: 文字の組み方
section: how-to
order: 7
description: 書体、太さ、間隔、そして最初のスケッチの形で表示する方法。
---

Dotastra は、名前、見出し、ラベル、パズル、模様など、短い行に向いています。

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

## 2つの書体

**Dotastra Nova** の幅は Asanova と同じです。**Dotastra Roma** の幅は Microma JP と同じで、Nova より 4分の1ほど広く、横の棒が縦の棒より少し細くなっています。どちらにも同じ36文字が入っているので、混ぜて使えます。

## 9つの太さ

`100` から `900` までを指定します。点と棒の間隔はどの太さでも同じなので、太い文字ほど幅が広くなります。そのため、太くすると行も長くなります。`font-synthesis: none` を指定すると、ブラウザーが斜体を自動で作るのを防げます。

## 文字の間隔

文字と文字の間は、棒とその点の間よりも必ず広くしてあります。点が隣の文字の一部に見えないようにするためです。`letter-spacing` を少し広げるのは問題ありません。マイナスの値にすると、点が隣の文字に近づくので避けてください。

数字は10個とも同じ幅なので、表でも縦にそろいます。

## 最初のスケッチの形

最初のスケッチでは、D、N、X が B、F、Z と同じ形でした。フォントでは、それぞれに別の形があります。スタイルセット 1（`ss01`、「As first sketched」）を使うと、この3文字をスケッチのときの形で表示します。その場合、同じ形が2通りに読めることがあります。

## 読み方を添える

この文字を読めない人がほとんどです。意味を伝えたいときは、ふつうの文字を横に添えるか、説明文に書いてください。
