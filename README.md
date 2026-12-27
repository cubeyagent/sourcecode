<p align="center">
  <img src="assets/sourcecode-logo.png" alt="SourceCode logo" width="96" height="96">
</p>

<h1 align="center">SourceCode</h1>

<p align="center">
  A clean, minimal, dark-only editor mod for Visual Studio Code (Code-OSS).<br>
  Black and white, with green and blue accents. Less clutter, just code.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-22C55E?style=flat-square"></a>
  <a href="docs/RELEASE_NOTES.md"><img alt="Version 0.2.0" src="https://img.shields.io/badge/version-0.2.0-3B82F6?style=flat-square"></a>
  <img alt="Theme: dark only" src="https://img.shields.io/badge/theme-dark%20only-000000?style=flat-square">
  <img alt="Accents: green and blue" src="https://img.shields.io/badge/accents-green%20%2B%20blue-2563EB?style=flat-square">
  <a href="CONTRIBUTING.md"><img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-22C55E?style=flat-square"></a>
</p>

![SourceCode preview with Rust code](assets/sourcecode-rust-preview-cropped.png)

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
.github/       issue templates, pull request template, release notes config
assets/        logo (svg + png)
docs/          forking guide, release notes
extensions/    sourcecode-theme (dark only), sourcecode-welcome
scripts/       branding patch + extension packaging
settings/      recommended clean, dark-only settings
product.json   Code-OSS product overrides (name, no AI, no telemetry)
install.sh     mod an existing editor
```

## Documentation

- [Changelog](CHANGELOG.md)
- [Release notes](docs/RELEASE_NOTES.md)
- [Roadmap](ROADMAP.md)
- [Forking guide](docs/FORKING.md)

## Community

- [Contributing](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
- [Issues](https://github.com/dotzyagent/sourcecode/issues)

## License

MIT. VS Code / Code-OSS is (c) Microsoft, also MIT. SourceCode is not
affiliated with or endorsed by Microsoft.

## Website

https://dotzyagent.github.io/sourcecode/

## Contributors

- **GhostMox** - contributor
- **Dotzy** - contributor

Thanks to GhostMox and Dotzy for creating and contributing to SourceCode.

GhostMox: [@krypt1ng-k0r3](https://github.com/krypt1ng-k0r3)
<p align="center">
  <img src="assets/sourcecode-rust-preview.png" alt="SourceCode preview with Rust 
