---
title: TypeScript
section: how-to
order: 8
description: パッケージに付属する型定義。
---

パッケージには CSS 用の型定義があるので、`import "@johnmorrisdotca/dotastra"` は型チェックを通ります。`noUncheckedSideEffectImports` を有効にしていても問題ありません。CSS からは何もエクスポートされません。

`resolveJsonModule` を有効にすると、`metadata.json` を読み込めます。

```ts no-check
import "@johnmorrisdotca/dotastra";
import metadata from "@johnmorrisdotca/dotastra/metadata.json" with { type: "json" };

export type Family = keyof typeof metadata.files;
export type Weight = keyof (typeof metadata.files)["Dotastra Nova"];

/** The canvas or CSS `font` shorthand for a style of Dotastra at a size in pixels. */
export const dotastra = (size: number, family: Family = "Dotastra Nova", weight: Weight = "400"): string => `${weight} ${size}px "${family}"`;
```

テストでは、`moduleResolution: "bundler"` で型チェックしています。
