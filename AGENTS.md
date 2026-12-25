# Agents: Dotastra

- **Read [docs/design-rules.md](docs/design-rules.md) in full before you draw, change or judge a character.** It holds every rule, the size table and what each character is made of.
- **Bars and round dots only.** At most two lines, never crossing, and at most three dots.
- **A dot has one distance from the bar beside it in every weight of a family.** Never move a dot to change a letter's width. A bolder letter gets wider instead.
- **The designer decides the shapes.** Suggest with a picture; never change or remove a character, a weight or a family on your own.
- **The fonts are built, never edited by hand.** `pnpm build` writes `fonts/`, the stylesheets, `metadata.json`, `unicode.json` and `builder-data.js`, and CI refuses a commit that differs from the build.
- **Ports.** Only 9550 to 9574 (this project's block): 9550 demo, 9551 browser tests, 9552 pictures, 9553 and up for anything else and for worktrees. Every server names its port explicitly.
- **Licence.** SIL Open Font License 1.1. Bar thickness and letter widths were measured from Asanova and Microma JP; no outline comes from any other font.
- **Commits carry a person's name, never a tool's.** No co-author trailer naming a model or tool, and no tool or model name in a commit, pull request, code, comment or doc.
- **Words in both languages.** Anything a person reads on the site, in the README and in the guides is in English and in Japanese.
- **Versions.** `package.json` holds the version. The build puts it in the fonts, `CITATION.cff` and the dated changelog repeat it, and the release tag is `v` followed by it.
- **Checks.** Run `pnpm build` and `pnpm check` in the Python environment, and `pnpm test`, `pnpm test:demo` and `pnpm test:usage`, before pushing. Stage files by name.
- **Pictures.** After a change to a drawing or the demo, run `pnpm screenshots` and commit `docs/images`.
- **Releases.** Pushing a version tag publishes to npm from `release.yml`. The first publish of the package needs the maintainer's own login.
