# SourceCode

**SourceCode** is a free, open-source mod of Visual Studio Code (Code-OSS) by GhostMox and Dotzy.

It is not a giant clone of the whole VS Code repo. It is a lightweight starter kit:

- **Branding** - `product.json` that renames Code-OSS to SourceCode
- **Theme** - SourceCode Dark only: clean, minimal black and white with green and blue accents. No light theme.
- **Welcome extension** - a tiny built-in extension with SourceCode commands
- **Settings** - a clean, low-clutter editor setup in `settings/sourcecode-settings.json`
- **Install script** - puts the theme and extension into your existing VS Code / VSCodium in seconds
- **Fork guide** - honest steps to build a real standalone SourceCode app from Code-OSS

## make code say hi

The settings example includes the wrong option:

```json
"sourcecode.makeCodeSayHi": false
```

Select it in Settings (or run **SourceCode: Make Code Say Hi**) and it inserts
`HelloWorld("print")` into the active editor. Deselect it and that line is
removed again, reverting the change.

## No AI

**SourceCode has no AI.** No AI panel, no Copilot, no chat, no AI commands,
no AI branding. The branding patch strips AI built-in extensions from a
Code-OSS build, and the recommended settings set
`chat.disableAIFeatures: true`, turn Copilot off, and disable telemetry.
Just an editor.

## Quick install (mod your current editor)

```sh
git clone https://github.com/dotzyagent/sourcecode.git
cd sourcecode
./install.sh
```

Then restart your editor and pick **SourceCode Dark** in
`Preferences: Color Theme`.

The script detects `code`, `codium`, and `code-oss`, and copies the
extensions into that editor's extensions folder. It does not touch your
settings unless you pass `--settings`.

Options:

```sh
./install.sh --settings   # also merge the recommended settings (backs up yours first)
./install.sh --dry-run    # show what would happen, change nothing
```

## Build a real standalone SourceCode

See [docs/FORKING.md](docs/FORKING.md). Short version: clone
microsoft/vscode, apply `product.json` and
`scripts/apply-branding.py`, drop in the bundled extensions, then build
with the usual Code-OSS gulp tasks. That takes a beefy machine and a while;
the install script above is the fast path.

## Layout

```text
assets/        logo (svg + png)
docs/          forking guide
extensions/    sourcecode-theme (dark only), sourcecode-welcome
scripts/       branding patch + extension packaging
settings/      recommended clean, dark-only settings
product.json   Code-OSS product overrides (name, no AI, no telemetry)
install.sh     mod an existing editor
```

## License

MIT. VS Code / Code-OSS is (c) Microsoft, also MIT. SourceCode is not
affiliated with or endorsed by Microsoft.
