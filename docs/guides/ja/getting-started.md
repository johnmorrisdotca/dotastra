---
title: はじめに
section: tutorial
order: 1
description: 数分で、2つの書体の Dotastra をウェブページに表示します。
---

Dotastra（ドタストラ）は、棒と丸い点だけで描いたアルファベットです。**Dotastra Nova** と、横に広い **Dotastra Roma** の2つの書体があり、どちらにも Thin（100）から Black（900）まで9つの太さがあります。入っているのは、A から Z、0 から 9、ひらがなの基本の46文字、空白です。句読点などの記号、「が」や「ぱ」のように点や丸が付く文字、「っ」のような小さい文字、カタカナは、まだありません。オープンソースで、商用でも無料で使えます（[ライセンス](licence.md)）。

## 見出しのあるページ

次の内容を `dotastra.html` という名前で保存して、開いてください。`link` タグが、jsDelivr という CDN からフォントを読み込みます。インストールは不要です。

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

ふつうの文字を打つと、フォントが棒と点の形で表示します。データは元の文字のままなので、検索、コピー、画面読み上げもそのまま使えます。小文字を打っても、大文字と同じ形になります。

## 次のステップ

- [デモ](https://johnmorrisdotca.github.io/dotastra/?lang=ja)で、好きな言葉を試せます。
- [読み方](reading.md)を覚えられます。
- [フォントをダウンロード](downloads.md)して、[パソコンで使えます](desktop.md)。
- [HTML や CDN](html-and-cdn.md)、[バンドラー](bundlers.md)、[フレームワーク](frameworks.md)から使えます。
- 太さ、大きさ、間隔は[文字の組み方](setting-type.md)を、アルファベットの成り立ちは[Dotastra ができるまで](design-story.md)をご覧ください。
