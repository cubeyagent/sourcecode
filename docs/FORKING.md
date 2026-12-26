# Making the real standalone SourceCode app

SourceCode ships as a lightweight mod first because a full editor build
is heavy. This is the honest route to a standalone app.

## 1. Get Code-OSS

Code-OSS is the open-source core of VS Code, MIT licensed:

```sh
git clone https://github.com/microsoft/vscode.git
cd vscode
```

That clone is gigabytes. Building it needs Node, Python, a C++ toolchain
and a lot of time and RAM — follow the upstream
[How to Contribute](https://github.com/microsoft/vscode/wiki/How-to-Contribute)
guide for your OS. We do not copy that source into this repo.

## 2. Apply SourceCode branding

From this repo:

```sh
python3 scripts/apply-branding.py /path/to/vscode
```

That merges `product.json` (name **SourceCode**, app name `sourcecode`,
data folder `.sourcecode`, protocol `sourcecode://`, bundle id
`com.ghostmox.sourcecode`), copies the SourceCode theme + welcome
extensions in as built-ins, and strips AI built-in extensions
(Copilot/chat) from the product definition.

**No AI in SourceCode.** No AI panel, no Copilot, no chat commands, no
AI branding. The recommended settings also set
`chat.disableAIFeatures: true` and turn Copilot off, and telemetry is off.

For a deeper no-AI build you can also delete `extensions/copilot` from
the checkout before building, the same way other forks strip parts they
do not want. [VSCodium](https://github.com/VSCodium/vscodium) is a good
reference for how a community fork handles telemetry removal, update
servers and the extension marketplace — read their patches, do not just
copy their branding.

## 3. Build

Use the upstream build for your platform, for example:

```sh
npm install
npm run compile
./scripts/code.sh   # run the dev build
```

Release builds (`gulp vscode-linux-x64` etc.) are documented upstream.
Signing/notarizing macOS and Windows builds needs your own certificates.

## Honest limits

- No prebuilt SourceCode binary is published yet. Until someone runs the
  full build above, the install script mod is the way to use SourceCode.
- The Microsoft extension marketplace is not available to forks; use
  Open VSX or install `.vsix` files (see `scripts/package-extensions.sh`).
- "Visual Studio Code" is a Microsoft trademark. SourceCode must keep
  its own name, icon and branding — that is what `product.json` is for.
