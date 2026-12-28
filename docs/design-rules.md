# Design rules

Every rule Dotastra is drawn by, for anyone who draws, checks or extends it. Read this before changing or adding a character.

In this file, set 1 is Dotastra Nova and set 2 is Dotastra Roma.

## The idea in short

There are two parts, a **bar** and a **dot**. A character is told apart by which bars it has, and by which corner, edge or middle its dots sit in. It is never told apart by a small difference in size or spacing, so it survives quick, messy handwriting.

## 1. Parts

1. Only full bars and round dots. No short dashes, no other shapes. Kana (section 8) also have short strokes and rings.
2. A bar is level, upright, slanted or bent. A bent bar has two arms and counts as two lines.
3. At most two lines in a character. Lines never cross. In Q the right end of the top bar turns down; that tick belongs to the bar and is not a line of its own.
4. At most three dots. Two or fewer is better.
5. All dots in a style are the same size. All upright, slanted and bent bars have the same thickness. Level bars have it too in set 1; in set 2 they are a little thinner, as in Microma JP, because a level bar looks thicker than an upright one of the same size.

## 2. Bars

1. Every level bar in a style has the same width, in letters and numbers alike.
2. Every upright, slanted or bent bar runs the full height, from the top line to the baseline (700 units).
3. No odd angles. Within a style, letters of one kind share one slant: X Y Z; A D N U V; C G K P R.
4. Bends are round. The ends of slanted bars are cut level.
5. **No sharp tips.** The open ends of C G K P R are cut upright at the O's width. The cut end is up to half a bar high, and smaller where a full cut would bring the dot of G or R closer than its set distance.

## 3. Dots

1. A dot in a letter is at the top, the middle or the bottom, and lines up exactly with that edge or with the middle.
2. Two dots in a character are always apart, at opposite edges: one at the top and one at the bottom, or one at each side.
3. **A dot beside a bar has one distance, the same in every style of a set,** from Thin to Black: 160 in set 1 and 221 in set 2, measured from the edge of the dot to the bar. It never gets smaller when the font gets bolder; the letter gets wider instead. It holds for B E F H J K L M T W. **Never move a dot to make a letter wider or narrower.**
   - **Where the height sets the room,** the gap does get smaller with thicker bars: between two level bars (S and the numbers) and inside `<` and `>` (G, R). Letters are 700 high in every style, so thicker bars and dots leave less between them. There it is 350 minus the level bar's thickness minus half the dot's width.
   - **No gap is ever under 75.** That is the smallest gap between the bars of B and E in Asanova Bold. In the boldest styles the level bars and the dots stop growing so that it holds.
4. **A dot beside a diagonal sits at the very edge of the letter's box,** touching its outer side. The box is the rectangle around the letter's bars. This holds for every letter with a diagonal and a dot: G K N R V X Y Z.
   - In N, V, X, Y and Z the dot is in a corner of the box, at the top or the bottom, never in the middle.
   - In G and R it is in the middle of the open side.
   - In K there is no room for the dots inside the box, so they stand outside it on the left, at the distance of rule 3, and the box grows with them. In Thin there is room, and they stand at its edge.
5. Between or beside level bars, use one centred dot, or two dots with one at each side. A dot's place along a level bar must never be the only difference between two characters.

## 4. Widths

1. **Widths come from real letters, never made up.** The O of a style is as wide as the O of the font it follows, at the same bar thickness.
2. **The O sets the width.** Every level bar is as wide as the O, and so is the bar part of every letter with a slant or a bend.
3. **Dots never squeeze a letter.** The bar part keeps its full width and the dots keep their distance from it. If a dot does not fit, the letter gets wider; the bar is never made smaller and the dot is never moved closer. So K is wider than the O: it is C with two dots outside it. H is slightly wider.
4. Letters made only of upright bars and dots get their width from the dot distance, so they may be narrower than the O: B E F J L T share one width, and M and W share one. **The dot distance comes before the width:** M and W are narrower than the O in the light styles and wider in the bold ones, as wide as the dot distance makes them.
5. I is only dots, so it is as wide as a dot. 0 is drawn as one dot too, but takes the same space as 1 to 9, so that numbers line up in a list.
6. The space between characters starts at 256 in set 1 and 296 in set 2, and grows by 6 with each bolder style. It is always wider than the gap between a bar and its own dot, so neighbours do not merge. Beside a side that ends in a slant or a point it is 24 less, and beside the ends of level bars 12 less, because those sides look more open than an upright bar.
   - **Kerning** closes the hole between two letters whose bars face each other, such as P P or C C. It is never used on a side with a dot: the dot could be read with the wrong letter.
   - The space between words is twice the space between letters, on top of it.
7. **Bolder takes more space.** Every character takes more space in a bolder style than in a lighter one, as in Asanova and Microma JP.
8. These rules add to the usual conventions of type design; they do not replace them. Where nothing is written here, do what a well-made font does, and measure Asanova and Microma JP to see it.

## 5. Numbers

1. **0 is one dot. 1 is one level bar.** Both sit at the middle height.
2. **2 to 5 have one level bar, 6 to 9 have two.** The second bar adds four.
3. In each group of four the dots count up: one dot, one dot, two dots, two dots.
4. **Even numbers have their dots underneath, odd numbers on top.**
5. No upright or slanted bars. Those belong to the letters.
6. The parts hold together instead of being pushed to the edges. 6 to 9 fill the full height with even gaps. 2 to 5 use that same gap and are centred on the middle height.
7. No number has the same parts in the same order as a letter, even if the spacing is ignored.
8. A number never depends on the empty space above or below it.

| | One dot, underneath | One dot, on top | Two dots, underneath | Two dots, on top |
|---|---|---|---|---|
| One bar | 2 | 3 | 4 | 5 |
| Two bars | 6 | 7 | 8 | 9 |

## 6. Sizes

Letter height is 700 units in every style. There are two sets of nine styles. Set 1 follows Asanova. Set 2 follows Microma JP, which is wider.

| Set 1, from Asanova | Thin | Extra Light | Light | Regular | Medium | SemiBold | Bold | Extra Bold | Black |
|---|---|---|---|---|---|---|---|---|---|
| Upright, slanted and bent bars, thickness | 44 | 64 | 88 | 120 | 134 | 149 | 178 | 200 | 220 |
| Level bars, thickness | 44 | 64 | 88 | 120 | 134 | 149 | 178 | 178 | 178 |
| Dot, across | 74 | 92 | 112 | 140 | 152 | 165 | 190 | 194 | 194 |
| Dot beside a bar | 160 | 160 | 160 | 160 | 160 | 160 | 160 | 160 | 160 |
| Gap between the rows of a number, and in S | 269 | 240 | 206 | 160 | 140 | 118 | 77 | 75 | 75 |
| Width of the O, and every level bar | 604 | 624 | 648 | 680 | 694 | 709 | 738 | 760 | 780 |

The real O of Asanova is 710 wide at line 150 and 755 at line 195: one unit wider for each unit of thickness. All nine styles lie on that line.

| Set 2, from Microma JP | Thin | Extra Light | Light | Regular | Medium | SemiBold | Bold | Extra Bold | Black |
|---|---|---|---|---|---|---|---|---|---|
| Upright, slanted and bent bars, thickness | 32 | 47 | 65 | 88 | 106 | 125 | 161 | 190 | 215 |
| Level bars, thickness | 29 | 40 | 55 | 73 | 87 | 102 | 131 | 154 | 167 |
| Dot, across | 64 | 77 | 93 | 112 | 128 | 144 | 175 | 200 | 216 |
| Dot beside a bar | 221 | 221 | 221 | 221 | 221 | 221 | 221 | 221 | 221 |
| Gap between the rows of a number, and in S | 289 | 271 | 249 | 221 | 199 | 176 | 131 | 96 | 75 |
| Width of the O, and every level bar | 820 | 831 | 844 | 861 | 874 | 888 | 915 | 936 | 955 |

Regular and Bold have the real upright and level lines and the real O of Microma JP. The other styles lie on the same line.

- A style based on another font must match that font's width as well as its line. Thin lines do not mean narrow letters.
- The round bends come from the idea of Asanova's, the wide stance and level-cut ends from Microma JP's.

## 7. Every character

"Bend" is an upright bar and a slanted bar joined by a round bend.

| | Bars | Dots |
|---|---|---|
| A | bend at the top, upright on the right | none |
| B | upright | right, middle |
| C | `<` | none |
| D | bend at the top, upright on the left | none |
| E | upright | right, top and bottom |
| F | upright | right, top |
| G | `<` | right side, middle |
| H | upright | left bottom and right top |
| I | none | top and bottom |
| J | upright | left, bottom |
| K | `<` | left, top and bottom |
| L | upright | right, bottom |
| M | two uprights | between them, top |
| N | as D | right, top |
| O | level, top and bottom | none |
| P | `>` | none |
| Q | as O, with a tick down and to the left from the right end of the top bar | none |
| R | `>` | left side, middle |
| S | as O | one in the centre |
| T | upright | left, top |
| U | D upside down: bend at the bottom, upright on the left | none |
| V | as U | right, bottom |
| W | two uprights | between them, bottom |
| X | `\` | right top and left bottom |
| Y | `/` | left top |
| Z | `/` | left top and right bottom |
| 0 | none | one in the centre |
| 1 | level, middle | none |
| 2 | one level | one underneath |
| 3 | one level | one on top |
| 4 | one level | two underneath |
| 5 | one level | two on top |
| 6 | two level | one underneath |
| 7 | two level | one on top |
| 8 | two level | two underneath |
| 9 | two level | two on top |

Letters that go together:

- F, T, J and L are one upright with a dot in each of the four corners.
- N is D with a dot. V is U with a dot.
- U is D upside down, V is N upside down and W is M upside down.
- P is C mirrored and R is G mirrored.
- S is O with a dot and Q is O with a tick.

Lowercase types the same letters.

## 8. Kana

The 46 basic hiragana. There are no voiced kana, small kana, long mark or katakana yet.

1. **Each row of kana, such as ka ki ku ke ko, has one shape of its own,** its root. No root is the shape of a letter.
2. **The marks on the root give the vowel, and count up:** a has none, i a dot, u a stroke, e a stroke and a dot, o two strokes.
3. **The marks have one order.** On a level root the first is above and the second underneath; on an upright root, left and then right; on a slanted root, upper left and then lower right. The first mark is never on the second side.
4. At most three pen strokes in a kana, and two in a vowel. A dot is one stroke. A mark that runs on from the root adds none.
5. Under a level root the o bar is as long as the root. Only in to is it shorter.
6. A tick on a level root leans to the right. A bar beside a slanted root has the root's slant.
7. All bars have the thickness of the style's level bar. Where that is thinner than the letters' bars, the slanted roots lean a little more, so that they are as wide as a slanted letter.
8. A dot stands in the same place in every style. All kana dots in a style have one size: the letters' size, except in Nova Bold, Extra Bold and Black (185) and in Roma Extra Bold (197) and Black (190), where a smaller one keeps the smallest gap of 75.
9. Every kana is centred on the middle height, like the numbers. The space beside it follows rule 6 of section 4, and bolder takes more space.
10. A root is never redrawn to make a mark fit. A kana written badly must not turn into another one of its row.

| Row | Root | Pen strokes, a i u e o |
|---|---|---|
| vowels | a level bar with its left end turned back over it | 1 2 1 2 2 |
| k | a slash with a level foot to the right | 1 2 2 3 3 |
| s | an upright with a foot that rises to the right | 1 2 1 2 2 |
| t | a level bar that curves up at the left | 1 2 2 3 3 |
| n | a slash with a ring at the foot | 1 2 2 3 3 |
| h | an upright with a ring at the left of its foot | 1 2 1 2 1 |
| m | a level bar with a ring on its right end | 1 2 2 3 3 |
| y | a level bar with its right end curved down and back | ya 1, yu 2, yo 2 |
| r | an upright that curves to the left at the foot | 1 2 2 3 3 |
| w | a slash with a level bar at the top | wa 1, wo 3 |
| ん | a slash with a shorter one at its lower right | 2 |

## 9. Adding or changing a character

1. The designer decides every shape. Suggest a change and show it as a picture; do not change a letter on your own.
2. Go through sections 1 to 5, rule by rule, before showing a drawing.
3. Compare it with every other character, in every style. If two are the same or too close, say so before building.
4. Imagine it written fast and badly: dots drift, bars tilt, gaps close. If it could then be read as another character, look for a better one.
5. Look at it in every style, alone and in words.

Pairs to watch, because they are the closest:

- T and Y: only the lean of the bar.
- D and N, U and V: only one dot.
- B and G, L and V: easy to mix up when written badly, most of all in a narrow style with thin bars.
- mo and o, ka and sa, na and ha: the closest kana, most of all at small sizes.

Shapes that are already taken, so future signs cannot use them:

- Two level bars are O, so equals needs another shape.
- One level bar at the middle height is 1, so hyphen and minus need another shape.
- One dot at the middle height is 0, so the full stop must not look like it.
- Two dots, one above the other, are I, so the colon needs another shape.

## 10. Working on the files

- The drawings are in `moji-editor/centre-lines.json`. A character changed and confirmed in Moji Editor is in `moji-editor/glyphs/` and wins over that file.
- `pnpm build` uses confirmed drawings only. `python sources/build.py --drafts` uses the others too.
- `pnpm check` holds every style to the rules that can be measured: the number of bars and dots, the places of the dots, the distance from a dot to its bar, the smallest gap, one width for the numbers, and more space for a bolder style.
- After a build, say which characters were picked up and which were skipped, and show the new pictures.
- When a rule changes, change this file in the same pull request. It is the only place the rules are written in full.
