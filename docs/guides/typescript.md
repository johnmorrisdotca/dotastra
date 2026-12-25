---
title: TypeScript
section: how-to
order: 8
description: The types that come with the package.
---

The package has types for its stylesheets, so `import "@johnmorrisdotca/dotastra"` passes type checking, also with `noUncheckedSideEffectImports` on. The stylesheets export nothing.

With `resolveJsonModule` on you can read `metadata.json`:

```ts no-check
import "@johnmorrisdotca/dotastra";
import metadata from "@johnmorrisdotca/dotastra/metadata.json" with { type: "json" };

export type Family = keyof typeof metadata.files;
export type Weight = keyof (typeof metadata.files)["Dotastra Nova"];

/** The canvas or CSS `font` shorthand for a style of Dotastra at a size in pixels. */
export const dotastra = (size: number, family: Family = "Dotastra Nova", weight: Weight = "400"): string => `${weight} ${size}px "${family}"`;
```

The tests check this with `moduleResolution: "bundler"`.
