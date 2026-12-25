"""Write metadata.json, unicode.json and the stylesheets from the built fonts. --check compares instead of writing."""
import argparse
import json
from itertools import groupby

from fontTools.ttLib import TTFont

from styles import FAMILIES, ROOT, WEIGHTS, file_name, package_version


def unicode_ranges(points):
    """Consecutive values have the same difference from their index."""
    spans = []
    for _, group in groupby(enumerate(sorted(points)), key=lambda pair: pair[1] - pair[0]):
        values = [point for _, point in group]
        spans.append(f"U+{values[0]:04X}" + (f"-{values[-1]:04X}" if len(values) > 1 else ""))
    return ",".join(spans)


def sheet(short):
    return "\n".join(
        f'''@font-face {{
  font-family: "{FAMILIES[short]}";
  src: url("./fonts/{file_name(short, name)}.woff2") format("woff2");
  font-style: normal;
  font-weight: {weight};
  font-display: swap;
}}
'''
        for weight, name in WEIGHTS.items()
    )


def generate():
    files, seen = {}, set()
    for short, family in FAMILIES.items():
        files[family] = {}
        for weight, name in WEIGHTS.items():
            files[family][weight] = {}
            for fmt in ("woff2", "ttf"):
                path = ROOT / "fonts" / f"{file_name(short, name)}.{fmt}"
                with TTFont(path) as font:
                    assert font["OS/2"].usWeightClass == weight, path
                    seen.add((tuple(sorted(font.getBestCmap())), len(font.getGlyphOrder())))
                files[family][weight][fmt] = {"path": path.relative_to(ROOT).as_posix(), "bytes": path.stat().st_size}
    (points, glyphs), = seen
    yield "metadata.json", json.dumps({
        "families": list(FAMILIES.values()), "version": package_version(), "category": "display",
        "license": "OFL-1.1", "weights": list(WEIGHTS), "styles": ["normal"],
        "variable": False, "characters": len(points), "glyphs": glyphs, "files": files,
    }, indent=2) + "\n"
    yield "unicode.json", json.dumps({"all": unicode_ranges(points)}, indent=2) + "\n"
    yield "nova.css", sheet("Nova")
    yield "roma.css", sheet("Roma")
    yield "index.css", sheet("Nova") + "\n" + sheet("Roma")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    for name, text in generate():
        path = ROOT / name
        if not args.check:
            path.write_text(text, encoding="utf-8")
        elif path.read_text(encoding="utf-8") != text:
            raise SystemExit(f"Regenerate {name} with python sources/metadata.py")
