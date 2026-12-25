"""Write builder-data.js, the outlines, widths and pairs that the builder and the demo draw with."""
import argparse
import json

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

from styles import FAMILIES, ROOT, STYLES, file_name, package_version


def read(key):
    short, name, _ = STYLES[key]
    with TTFont(ROOT / "fonts" / f"{file_name(short, name)}.ttf") as font:
        order = font.getGlyphOrder()
        number = {glyph: i for i, glyph in enumerate(order)}
        glyph_set = font.getGlyphSet()
        glyphs = []
        for glyph in order:
            pen = SVGPathPen(glyph_set, ntos=lambda v: f"{v:g}")
            # SVG counts y downward.
            glyph_set[glyph].draw(TransformPen(pen, (1, 0, 0, -1, 0, 0)))
            shape = font["glyf"][glyph]
            box = (shape.xMin, shape.xMax) if shape.numberOfContours else (0, 0)
            glyphs.append([font["hmtx"][glyph][0], *box, pen.getCommands()])
        cmap = {point: number[glyph] for point, glyph in sorted(font.getBestCmap().items())}
    pairs = json.loads((ROOT / "sources/kerning.json").read_text(encoding="utf-8"))[key]
    return cmap, {"glyphs": glyphs, "kern": {f"{number[a]} {number[b]}": k for a, b, k in pairs}}


def generate():
    styles, cmaps = {}, []
    for key, (short, _, weight) in STYLES.items():
        cmap, styles[f"{short.lower()}-{weight}"] = read(key)
        cmaps.append(cmap)
    assert all(cmap == cmaps[0] for cmap in cmaps)
    with TTFont(ROOT / "fonts/DotastraNova-Regular.ttf") as font:
        data = {
            "copyright": font["name"].getDebugName(0),
            "license": "OFL-1.1",
            "version": package_version(),
            "families": {short.lower(): family for short, family in FAMILIES.items()},
            "unitsPerEm": font["head"].unitsPerEm,
            "ascent": font["hhea"].ascent,
            "descent": -font["hhea"].descent,
            "cmap": cmaps[0],
            "styles": styles,
        }
    return "const DOTASTRA = " + json.dumps(data, separators=(",", ":")).replace("],[", "],\n[") + ";\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    path = ROOT / "builder-data.js"
    if not args.check:
        path.write_text(generate(), encoding="utf-8")
    elif path.read_text(encoding="utf-8") != generate():
        raise SystemExit("Regenerate builder-data.js with python sources/builder_data.py")
