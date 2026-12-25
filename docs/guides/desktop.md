---
title: Use it on your computer
section: how-to
order: 2
description: Install Dotastra on macOS, Windows or Linux and pick it in a design program.
---

Download the ZIP from [Downloads](downloads.md) and extract it. The TTF files are in its `fonts` folder. Install the styles you want, or all 18.

## macOS

1. Select the TTF files in Finder and open them. Font Book opens.
2. Press **Install**.

## Windows

1. Select the TTF files in File Explorer.
2. Right-click them and choose **Install**. On Windows 11 it may be under **Show more options**.

## Linux

Open a terminal in the folder with the TTF files and run:

```sh
mkdir -p ~/.local/share/fonts
cp Dotastra*.ttf ~/.local/share/fonts/
fc-cache -f
```

`fc-list | grep Dotastra` lists the files when they are installed.

## In a design program

Close the program and open it again, then choose **Dotastra Nova** or **Dotastra Roma** in the font list. Some programs list every weight as a style of the family. Others list the weights between Regular and Bold as fonts of their own, such as "Dotastra Nova Light".

- Leave kerning on. In programs that offer a choice, the font's own ("metrics" or "auto") kerning is the one to use.
- Do not use a program's fake bold or fake italic. There are nine real weights and no italic.
- Before you send artwork to someone without the font, turn the text into outlines or export a PDF with the font embedded. The licence allows both.

The font files follow the usual TrueType format. Installation has not been tested in every program.
