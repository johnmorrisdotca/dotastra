---
title: 描き方とビルド
section: explanation
order: 3
description: ファイルに書いた中心線を輪郭に変換し、TTF と WOFF2 で書き出します。
---

## 中心線

すべてのスタイルの、すべての文字の形のデータは [moji-editor/centre-lines.json](../../../moji-editor/centre-lines.json) にあります。棒は太さを持つ線、点は塗りつぶした円です。ビルドすると、棒に太さを付け、決められた位置で端を切り、輪郭として書き出します。

1 em は 1000 ユニットで、文字の高さはどれも 700 ユニットです。間隔を詰める文字の組み合わせは [sources/kerning.json](../../../sources/kerning.json) にあります。

## ビルドする

Python 3.12、Node 24、pnpm が必要です。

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

`pnpm build` は、`fonts/` の36個のファイルと、そこから作るファイルを書き出します。これらを手で編集しないでください。`pnpm check` では、書体名、収録文字、メトリクス、パッケージの中身を調べます。さらに、棒と点の数、点と棒の間隔、太いほど幅が広いことなど、すべてのスタイルが[デザインのルール（英語）](../../design-rules.md)どおりかを確かめます。

## Moji Editor で開く

[Moji Editor](https://github.com/johnmorrisdotca/moji-editor) でこのフォルダーを開くと、中心線を見られます。**C、G、K、P、R は、まだエディターで編集しないでください。** この5文字は、開いた側の端を縦にまっすぐ切ってあります。エディターはこの切り方に対応していないため、保存するとこの切り方が失われます。

文字の形は、デザイナーが画像を見て選んだときにだけ変えます。この決まりは[開発ガイド（英語）](../../../CONTRIBUTING.md)にあります。
