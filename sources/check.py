"""Hold the built fonts to their names, coverage and metrics, and the drawings to docs/design-rules.md."""
import json
import subprocess
import sys
from io import BytesIO

import pathops
import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont

from build import shape
from styles import FAMILIES, ROOT, STYLES, file_name, font_version

LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
FIGURES = "0123456789"
KANA = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"
COVERAGE = {0x20, 0xA0, *map(ord, LETTERS + LETTERS.lower() + FIGURES + KANA)}
DOT_TO_BAR = {"Nova": 160, "Roma": 221}
SMALLEST_GAP = 75


def check_font(path, short, name, weight):
    subprocess.run([sys.executable, "-m", "ots", str(path)], check=True, stdout=subprocess.DEVNULL)
    font = TTFont(path, recalcTimestamp=False)
    family, names, cmap = FAMILIES[short], font["name"], font.getBestCmap()
    plain = name in ("Regular", "Bold")
    assert set(cmap) == COVERAGE, path
    assert names.getDebugName(1) == (family if plain else f"{family} {name}")
    assert names.getDebugName(2) == (name if plain else "Regular")
    assert names.getDebugName(5) == "Version " + font_version()
    assert names.getDebugName(6) == file_name(short, name)
    assert (names.getDebugName(16), names.getDebugName(17)) == ((None, None) if plain else (family, name))
    assert "Dotastra Project Authors" in names.getDebugName(0) and "Open Font License" in names.getDebugName(13)
    assert abs(font["head"].fontRevision - float(font_version())) < 1 / 65536
    assert font["OS/2"].usWeightClass == weight and font["OS/2"].fsType == 0
    assert font["OS/2"].fsSelection == (0xA0 if name == "Bold" else 0xC0) and font["head"].macStyle == int(name == "Bold")
    assert all(cmap[ord(c)] == cmap[ord(c.lower())] for c in LETTERS), "lowercase types the same letters"
    for glyph in font.getGlyphOrder():
        shown = font["glyf"][glyph]
        if shown.numberOfContours:
            ink = BoundsPen(font.getGlyphSet())
            font.getGlyphSet()[glyph].draw(ink)
            assert -10 <= ink.bounds[1] and ink.bounds[3] <= 710, (path, glyph)
            assert shown.xMin == font["hmtx"][glyph][1], (path, glyph)
    font.flavor = None
    bits = BytesIO()
    font.save(bits)
    face = hb.Font(hb.Face(bits.getvalue()))

    def set_line(text, **features):
        line = hb.Buffer()
        line.add_str(text)
        line.guess_segment_properties()
        hb.shape(face, line, features)
        assert all(one.codepoint for one in line.glyph_infos), text
        return [(one.codepoint, place.x_advance) for one, place in zip(line.glyph_infos, line.glyph_positions)]

    assert set_line("dotastra 2026") == set_line("DOTASTRA 2026")
    for new, twin in {"D": "B", "N": "F", "X": "Z"}.items():
        assert set_line(new) != set_line(twin), new
        assert set_line(new, ss01=True)[0][1] == set_line(twin)[0][1], new
    return {c: font["hmtx"][cmap[ord(c)]][0] for c in LETTERS + FIGURES + KANA}, [set_line(t) for t in (LETTERS, FIGURES, KANA, "PP CC AV TO")]


def reach(bar, x, y):
    """The radius of the largest circle around a point that does not touch the bar."""
    low, high = 0, 900
    for _ in range(16):
        r = (low + high) / 2
        k = 0.5522847 * r
        circle = pathops.Path()
        pen = circle.getPen()
        pen.moveTo((x + r, y))
        pen.curveTo((x + r, y + k), (x + k, y + r), (x, y + r))
        pen.curveTo((x - k, y + r), (x - r, y + k), (x - r, y))
        pen.curveTo((x - r, y - k), (x - k, y - r), (x, y - r))
        pen.curveTo((x + k, y - r), (x + r, y - k), (x + r, y))
        pen.closePath()
        if pathops.op(circle, bar, pathops.PathOp.INTERSECTION).area > 0.5:
            high = r
        else:
            low = r
    return low


def check_drawing(key, short, source):
    """At most two lines and three dots, one size of dot, and the distances of section 3."""
    sizes = set()
    for c in LETTERS + FIGURES:
        strokes = source["glyphs"][f"uni{ord(c):04X}"]["strokes"]
        bars = [shape([one]) for one in strokes if one["width"]]
        dots = [shape([one]).bounds for one in strokes if not one["width"]]
        joined = int(c == "Q")  # the tick is the end of the top bar
        lines = (len(bars) - joined) * (2 if c in "ACDGKNPRUV" else 1)
        assert lines <= 2 and len(dots) <= 3, (key, c)
        assert len(list(shape(strokes).contours)) == len(strokes) - joined, (key, c, "parts touch")
        sizes |= {round(right - left) for left, _, right, _ in dots}
        gaps = []
        for left, top, right, bottom in dots:
            radius, middle = (right - left) / 2, (top + bottom) / 2
            if c in LETTERS:
                assert min(abs(middle - y) for y in (radius, 350, 700 - radius)) < 1, (key, c, "dot between the lines")
            gaps += [reach(bar, (left + right) / 2, middle) - radius for bar in bars]
        nearest = min(gaps, default=SMALLEST_GAP)
        assert nearest > SMALLEST_GAP - 1.5, (key, c, nearest)
        if c in "BEFHJLMTW":
            assert abs(nearest - DOT_TO_BAR[short]) < 2, (key, c, nearest)
    assert max(sizes) - min(sizes) <= 1, (key, "dots of more than one size", sizes)
    kana_sizes = set()
    for c in KANA:
        strokes = source["glyphs"][f"uni{ord(c):04X}"]["strokes"]
        _, top, _, bottom = shape(strokes).bounds
        assert abs(top + bottom - 700) < 1, (key, c, "not centred on the middle height")
        bars = [shape([one]) for one in strokes if one["width"]]
        dots = [shape([one]).bounds for one in strokes if not one["width"]]
        assert len(dots) <= 1, (key, c, "more than one dot")
        for left, top, right, bottom in dots:
            kana_sizes.add(round(right - left))
            nearest = min(reach(bar, (left + right) / 2, (top + bottom) / 2) for bar in bars) - (right - left) / 2
            assert nearest > SMALLEST_GAP - 1.5, (key, c, nearest)
    assert max(kana_sizes) - min(kana_sizes) <= 1 and max(kana_sizes) <= max(sizes), (key, "kana dots", kana_sizes)


if __name__ == "__main__":
    sources = json.loads((ROOT / "moji-editor/centre-lines.json").read_text(encoding="utf-8"))["weights"]
    assert list(sources) == list(STYLES), "all eighteen styles, in order"
    lighter = {}
    for key, (short, name, weight) in STYLES.items():
        (space, desktop), (_, web) = [check_font(ROOT / "fonts" / f"{file_name(short, name)}.{fmt}", short, name, weight) for fmt in ("ttf", "woff2")]
        assert desktop == web, key
        assert len({space[c] for c in FIGURES}) == 1, (key, "numbers share one width")
        assert all(space[c] > lighter.get(short, {}).get(c, 0) for c in space), (key, "bolder takes more space")
        lighter[short] = space
        check_drawing(key, short, sources[key])
    print(f"{len(STYLES)} styles: names, coverage, metrics, shaping and the design rules hold.")
