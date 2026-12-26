# Contributing to SourceCode

Thanks for helping make SourceCode better. SourceCode is a clean, dark-only,
no-AI editor mod: black and white, green and blue accents, less clutter.

## Ground rules

- **No AI features.** No chat, no Copilot, no AI commands, panels, or branding.
- **Dark only.** Do not add a light theme or light-mode UI.
- **Clean and minimal.** Prefer removing clutter over adding options.
- **No previews / extensions page features** beyond what the editor already does.
- Keep the green (`#22C55E`) and blue (`#3B82F6`) accent palette on black/white.

## Getting started

```sh
git clone https://github.com/dotzyagent/sourcecode.git
cd sourcecode
./install.sh --dry-run
```

Test changes by running `./install.sh` into a throwaway VS Code / VSCodium
profile, restarting the editor, and selecting **SourceCode Dark**.

## Issues

Use the issue templates. Include your OS, editor (VS Code, VSCodium, or
Code-OSS) and version, what you expected, and what happened.

## Pull requests

1. Fork the repo and create a branch from `main`.
2. Keep changes small and focused; one topic per pull request.
3. Update `CHANGELOG.md` under **Unreleased**.
4. Make sure JSON files are valid and shell scripts pass `sh -n`.
5. Describe how you tested the change in the pull request template.

## Code style

- Two-space indent in JSON and JavaScript.
- Plain, dependency-free JavaScript in the bundled extensions.
- Comments explain why, not what.

By contributing you agree your work is licensed under the MIT License and
that you will follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Contributors

- **GhostMox** - contributor
- **Dotzy** - contributor

Thanks to GhostMox and Dotzy for creating and contributing to SourceCode.
