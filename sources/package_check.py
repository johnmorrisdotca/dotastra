"""Pack the package as npm does and check what is in it."""
import json
import os
import subprocess
import tarfile
from pathlib import Path
from tempfile import TemporaryDirectory

from styles import FAMILIES, ROOT, WEIGHTS, file_name

pkg = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
if os.environ.get("GITHUB_REF_TYPE") == "tag":
    assert os.environ["GITHUB_REF_NAME"] == "v" + pkg["version"]
assert pkg["license"] == "OFL-1.1"
assert not pkg.get("dependencies")
fonts = {f"fonts/{file_name(short, name)}.{fmt}" for short in FAMILIES for name in WEIGHTS.values() for fmt in ("ttf", "woff2")}
assert {path.relative_to(ROOT).as_posix() for path in (ROOT / "fonts").iterdir()} == fonts, "fonts/ has all eighteen styles and nothing else"
with TemporaryDirectory() as tmp:
    subprocess.run(["npm", "pack", "--ignore-scripts", "--silent", "--pack-destination", tmp], cwd=ROOT, check=True)
    archive, = Path(tmp).glob("*.tgz")
    with tarfile.open(archive) as tar:
        files = {f.name.removeprefix("package/"): tar.extractfile(f).read() for f in tar if f.isfile()}
    listed = {name for name in pkg["files"] if not name.endswith("/")}
    assert files.keys() == {"package.json", "README.md", *listed, *fonts}
    for name in files:
        assert files[name] == (ROOT / name).read_bytes(), name
    for value in pkg["exports"].values():
        for path in value.values() if isinstance(value, dict) else [value]:
            assert "*" in path or path.removeprefix("./") in files, path
    assert files["index.css"] == files["nova.css"] + b"\n" + files["roma.css"]
    print(len(files), "verified files,", archive.stat().st_size, "bytes")
