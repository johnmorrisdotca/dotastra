---
title: iframe で埋め込む
section: how-to
order: 6
description: iframe 1 つで、スクリプトなしで、どのページにも Dotastra の文字を表示します。
---

デモサイトには、埋め込み用のページ `embed.html` があります。アドレスに書いた文字を表示するので、自分のページにはフォントファイルもスクリプトも要りません。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Dotastra in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/dotastra/embed.html?text=DOTASTRA&family=roma&weight=700&size=64&spacing=40&ink=ef3d21&paper=f7f4e9"
      title="DOTASTRA, set in Dotastra Roma"
      width="640"
      height="160"
      loading="lazy"
      style="border: 0"
    ></iframe>
  </body>
</html>
```

## アドレスで指定できること

| パラメーター | 指定する内容 |
|---|---|
| `text` | 表示する文字 |
| `family` | 書体。`nova` か `roma` |
| `weight` | 太さ。`100` から `900` まで、100 ごと |
| `size` | 文字の大きさ（ピクセル） |
| `spacing` | 文字の間隔の追加分。文字の大きさの 1000 分の 1 単位で、`-200` から `500` まで |
| `ink` | 文字の色。`#` を付けない 6 桁の 16 進数 |
| `paper` | 背景の色。書き方は同じで、指定しないと透明です |
| `lang` | 文字の下に出るクレジットの言語。`en` か `ja` |

文字は、ふつうの URL と同じようにエンコードします。空白は `%20` です。文字は 500 字まで、大きさは 8 から 400 までです。

iframe には、書いてある言葉がわかる `title` を付けてください。棒と点の文字は読めない人がほとんどですし、画面読み上げソフトは `title` を読み上げます。`width` と `height` は、1 行が収まる大きさにします。
