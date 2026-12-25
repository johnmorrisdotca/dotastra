---
title: Upgrading
section: upgrading
order: 1
description: What a version number tells you, and how to move to a new one.
---

0.2.0 is the first public release. Every change is listed in the [changelog](../../CHANGELOG.md).

## What the number means

Until 1.0, the alphabet may still change.

- **Patch** (0.2.x): packaging, metadata or documentation.
- **Minor** (0.x.0): new characters or features, or changed drawings or spacing. Text may set a little differently.
- **Major** (x.0.0): a file path or a family name changes, or characters are removed.

The fonts carry the same version in the way fonts write it: 0.2.0 is `Version 0.200`.

## Moving to a new version

- **CDN:** `@0` follows new 0.x releases by itself. Write the full version if your layout must not move.
- **npm:** update the package.
- **Your own server or computer:** replace the font files, the stylesheets and `OFL.txt` together.
