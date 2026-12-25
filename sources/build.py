"""Build Dotastra Nova and Dotastra Roma from their centre lines.

  python sources/build.py            centre-lines.json + characters CONFIRMED in Moji Editor
  python sources/build.py --drafts   the same, but use unconfirmed drafts too

y grows downwards in the source: cap height 0, baseline 700.
"""
import json, re, sys

import pathops
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

from styles import FAMILIES, ROOT, STYLES, file_name, font_version

ED = ROOT / "moji-editor"
BASE = 700
VERSION = font_version()
COPYRIGHT = "Copyright 2026 The Dotastra Project Authors (https://github.com/johnmorrisdotca/dotastra)"
LICENSE = "This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is available with a FAQ at https://openfontlicense.org"
# Stylistic set 1: the letters exactly as first sketched, each a twin of another letter.
AS_SKETCHED = {"D": "B", "N": "F", "X": "Z"}


def draw(d, pen, closed):
    """Draw an SVG path (absolute M L H V Q C Z) with a fontTools pen."""
    x = y = 0
    open_ = False
    for cmd, args in re.findall(r"([A-Za-z])([^A-Za-z]*)", d):
        n = [float(v) for v in re.findall(r"-?(?:\d+\.?\d*|\.\d+)", args)]
        if cmd == "Z":
            pen.closePath(); open_ = False; continue
        size = {"M": 2, "L": 2, "H": 1, "V": 1, "Q": 4, "C": 6}[cmd]
        for i in range(0, len(n), size):
            a = n[i:i + size]
            if cmd == "H": a = [a[0], y]
            if cmd == "V": a = [x, a[0]]
            pts = list(zip(a[::2], a[1::2])); x, y = pts[-1]
            if cmd == "M" and i == 0:
                if open_: (pen.closePath if closed else pen.endPath)()
                pen.moveTo(pts[0]); open_ = True
            elif cmd == "Q": pen.qCurveTo(*pts)
            elif cmd == "C": pen.curveTo(*pts)
            else: pen.lineTo(pts[0])
    if open_: (pen.closePath if closed else pen.endPath)()


def shape(strokes):
    out = pathops.Path()
    for s in strokes:
        p = pathops.Path()
        draw(s["d"], p.getPen(), closed=not s["width"])
        if s["width"]:
            p.stroke(s["width"], pathops.LineCap.BUTT_CAP, pathops.LineJoin.ROUND_JOIN, 4)
            p.convertConicsToQuads(0.25)
        if s.get("trim"):
            top, bottom = s["trim"]
            box = pathops.Path(); q = box.getPen()
            q.moveTo((-5000, top)); q.lineTo((5000, top)); q.lineTo((5000, bottom)); q.lineTo((-5000, bottom)); q.closePath()
            p = pathops.op(p, box, pathops.PathOp.INTERSECTION)
        if s.get("cut"):
            left, right = s["cut"]
            box = pathops.Path(); q = box.getPen()
            q.moveTo((left, -5000)); q.lineTo((right, -5000)); q.lineTo((right, 5000)); q.lineTo((left, 5000)); q.closePath()
            p = pathops.op(p, box, pathops.PathOp.INTERSECTION)
        p.draw(out.getPen(glyphSet=None))
    out.simplify(fix_winding=True, keep_starting_points=False)
    return out


def advance_of(g):
    if g["advance"] is not None: return round(g["advance"])
    x0, _, x1, _ = shape(g["strokes"]).bounds
    return round(x1 - x0 + sum(g["sides"]))


def outline(g):
    pen = TTGlyphPen(None)
    if g["strokes"]:
        p = shape(g["strokes"])
        # y is flipped, which also turns the contours the way TrueType wants them
        p.draw(TransformPen(Cu2QuPen(pen, 0.5), (1, 0, 0, -1, g["sides"][0] - p.bounds[0], BASE)))
    return pen.glyph()


def edits(weight, drafts):
    """What was changed in Moji Editor: {code point: glyph}."""
    for f in sorted((ED / "glyphs").glob(f"*-{weight}.json")):
        e = json.loads(f.read_text())
        v = next((t for t in e.get("tags", []) if t["name"] == e.get("chosen")), None)
        v = e if drafts else v
        if v is None:
            print(f"skipped {e['char']} {weight}: draft, not confirmed"); continue
        print(f"using {e['char']} {weight} from the editor")
        yield "uni" + e["codepoint"], {k: v[k] for k in ("strokes", "sides", "advance")}


def build(weight, src):
    glyphs = src["glyphs"]
    for name, e in edits(weight, "--drafts" in sys.argv):
        glyphs[name] = {**glyphs.get(name, {}), **e}
    nice = lambda n: chr(int(n[3:], 16)) if re.fullmatch(r"uni00[46][0-9A-F]|uni005[0-9A]", n) else n

    nd = TTGlyphPen(None)
    for r in ([(60, 0), (60, 700), (440, 700), (440, 0)], [(120, 60), (380, 60), (380, 640), (120, 640)]):
        nd.moveTo(r[0]); [nd.lineTo(q) for q in r[1:]]; nd.closePath()
    glyf, adv = {".notdef": nd.glyph()}, {".notdef": 500}
    for n, g in glyphs.items():
        glyf[nice(n)], adv[nice(n)] = outline(g), advance_of(g)
    for a, b in AS_SKETCHED.items():
        glyf[a + ".ss01"], adv[a + ".ss01"] = outline(glyphs["uni%04X" % ord(b)]), adv[b]

    short, style, heavy = STYLES[weight]; family = FAMILIES[short]; bold = style == "Bold"; plain = style in ("Regular", "Bold")
    full = family + ("" if style == "Regular" else " " + style); ps = file_name(short, style)
    kerning = json.loads((ROOT / "sources/kerning.json").read_text())[weight]
    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(list(glyf))
    fb.setupCharacterMap({int(cp, 16): nice(n) for cp, n in src["cmap"].items()})
    fb.setupGlyf(glyf)
    t = fb.font["glyf"]
    fb.setupHorizontalMetrics({g: (adv[g], getattr(t[g], "xMin", 0) or 0) for g in glyf})
    fb.setupHorizontalHeader(ascent=900, descent=-250)
    fb.setupNameTable(dict(familyName=family if plain else full, styleName=style if plain else "Regular", uniqueFontIdentifier=f"{ps}-{VERSION}",
                           fullName=full, psName=ps, version=f"Version {VERSION}", designer="John Morris", copyright=COPYRIGHT,
                           licenseDescription=LICENSE, licenseInfoURL="https://openfontlicense.org",
                           **({} if plain else dict(typographicFamily=family, typographicSubfamily=style))))
    fb.setupOS2(sTypoAscender=900, sTypoDescender=-250, sTypoLineGap=0, usWinAscent=900, usWinDescent=250,
                sCapHeight=700, sxHeight=700, usWeightClass=heavy, fsType=0, achVendID="NONE",
                version=4, fsSelection=0xA0 if bold else 0xC0)
    fb.font["head"].fontRevision = float(VERSION)
    fb.font["head"].macStyle = 1 if bold else 0
    # The same source gives the same file, byte for byte.
    fb.font.recalcTimestamp = False
    fb.font["head"].created = fb.font["head"].modified = 3850070400
    fb.setupPost()
    fb.addOpenTypeFeatures('feature ss01 { featureNames { name "As first sketched"; }; '
                           + " ".join(f"sub {a} by {a}.ss01;" for a in AS_SKETCHED) + " } ss01;\n"
                           + "feature kern { " + " ".join(f"pos {a} {b} {k};" for a, b, k in kerning) + " } kern;")
    out = ROOT / "fonts"; out.mkdir(exist_ok=True)
    ttf = out / f"{ps}.ttf"
    fb.save(ttf)
    f = TTFont(ttf, recalcTimestamp=False); f.flavor = "woff2"; f.save(ttf.with_suffix(".woff2"))
    print("built", ttf.name)


def main():
    for weight, src in json.loads((ED / "centre-lines.json").read_text())["weights"].items():
        build(weight, src)


if __name__ == "__main__":
    main()
