import "@johnmorrisdotca/dotastra";
import metadata from "@johnmorrisdotca/dotastra/metadata.json" with { type: "json" };

export type Family = keyof typeof metadata.files;
export type Weight = keyof (typeof metadata.files)["Dotastra Nova"];

/** The canvas or CSS `font` shorthand for a style of Dotastra at a size in pixels. */
export const dotastra = (size: number, family: Family = "Dotastra Nova", weight: Weight = "400"): string => `${weight} ${size}px "${family}"`;
