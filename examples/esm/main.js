import "@johnmorrisdotca/dotastra";

// Wait for the fonts before measuring text or drawing on a canvas.
await document.fonts.load('700 48px "Dotastra Nova"', "DOTASTRA");
await document.fonts.load('400 32px "Dotastra Roma"', "BARS AND DOTS");

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
context.font = '700 48px "Dotastra Nova"';
context.fillText("DOTASTRA", 0, 56);
context.font = '400 32px "Dotastra Roma"';
context.fillText("BARS AND DOTS", 0, 104);
