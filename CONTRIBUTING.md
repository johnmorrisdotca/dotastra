# Contributing

Use Python 3.12, Node 24 and the pnpm version in `package.json`.

```sh
git clone https://github.com/johnmorrisdotca/dotastra.git
cd dotastra
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
pnpm install
pnpm build
pnpm check
```

## Changing a drawing

- Read the [design rules](docs/design-rules.md) first. They hold for every character in every weight.
- John Morris designed the alphabet and decides every shape. Suggest a change with a picture: the old and the new drawing in all nine weights, alone and in words.
- Change `moji-editor/centre-lines.json` and rebuild. Never edit a font file.
- Commit the fonts, the stylesheets, `metadata.json`, `unicode.json` and `builder-data.js` with the source.
- Include `OFL.txt` with any copy of the fonts.

## Versions

Use `MAJOR.MINOR.PATCH` in `package.json`. The build writes it into the fonts,
where 0.2.1 is `Version 0.201`. Give the changelog entry and `CITATION.cff` the
same version and the release date.

- A patch fixes packaging, metadata or documentation.
- A minor release adds characters or features, or revises drawings or spacing.
- A major release changes a file path or a family name, or removes characters.

The tag is `v` followed by the version. Pushing it runs the checks and publishes
to npm. Attach the ZIP to the GitHub release.
