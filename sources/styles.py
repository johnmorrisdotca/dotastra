"""The 18 styles, the package's version and where things are. Every other script reads them from here."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FAMILIES = {"Nova": "Dotastra Nova", "Roma": "Dotastra Roma"}
WEIGHTS = {100: "Thin", 200: "Extra Light", 300: "Light", 400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "Extra Bold", 900: "Black"}
# The name of a style in centre-lines.json and kerning.json: its family's short name, its style's name and its weight.
STYLES = {short + name.replace(" ", ""): (short, name, weight) for short in FAMILIES for weight, name in WEIGHTS.items()}


def file_name(short, name):
    return f"Dotastra{short}-{name.replace(' ', '')}"


def package_version():
    return json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]


def font_version():
    """1.2.3 is written 1.203 in a font, which has room for one point only."""
    major, minor, patch = map(int, package_version().split("."))
    assert minor < 10 and patch < 100
    return f"{major}.{minor}{patch:02}"
