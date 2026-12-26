# SourceCode

**SourceCode** is a free, open-source mod of Visual Studio Code (Code-OSS) by GhostMox and Dotzy.

It is not a giant clone of the whole VS Code repo. It is a lightweight starter kit:

- **Branding** — `product.json` that renames Code-OSS to SourceCode
- **Theme** — SourceCode Dark + SourceCode Light (black / white / blue, Dotzy style)
- **Welcome extension** — a tiny built-in extension with SourceCode commands
- **Install script** — puts the theme + extension into your existing VS Code / VSCodium in seconds
- **Fork guide** — honest steps to build a real standalone SourceCode app from Code-OSS

## No AI

**SourceCode has no AI.** No AI panel, no Copilot, no chat, no AI
commands, no AI branding. The branding patch strips AI built-in
extensions from a Code-OSS build, and the recommended settings set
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

```sh
./install.sh --settings   # also merge the recommended SourceCode settings
./install.sh --dry-run    # show what would happen, change nothing
```

## Build the real standalone app (fork)

See [docs/FORKING.md](docs/FORKING.md). Short version: clone
[microsoft/vscode](https://github.com/microsoft/vscode) (Code-OSS, MIT),
apply our branding with `scripts/apply-branding.py`, then build with the
upstream instructions. That build is heavy (gigabytes, long compile) —
that is exactly why this repo ships the lightweight mod first.

## What's inside

| Path | What it is |
| --- | --- |
| `product.json` | SourceCode branding for a Code-OSS build |
| `extensions/sourcecode-theme/` | Dark + light themes |
| `extensions/sourcecode-welcome/` | Welcome command + status bar star |
| `settings/sourcecode-settings.json` | Recommended settings |
| `install.sh` | One-command mod installer |
| `scripts/apply-branding.py` | Patches a Code-OSS checkout to SourceCode |
| `scripts/package-extensions.sh` | Builds `.vsix` files (needs `npx`) |
| `docs/FORKING.md` | How to make the full standalone fork |

## Honest limits

- This repo does **not** contain Microsoft's VS Code source or binaries.
  The editor itself comes from Code-OSS (MIT) — we only ship our mod on top.
- The install script mods an editor you already have. The standalone app
  needs the full Code-OSS build described in the fork guide.
- "Visual Studio Code" is a Microsoft trademark. SourceCode is an
  independent mod and is not affiliated with Microsoft.

## License

MIT — see [LICENSE](LICENSE). Code-OSS itself is MIT licensed by Microsoft.
