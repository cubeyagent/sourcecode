#!/bin/sh
# Build .vsix files for the SourceCode extensions (needs node + npx).
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
mkdir -p "$ROOT/dist"
for ext in sourcecode-theme sourcecode-welcome; do
  echo "packaging $ext"
  (cd "$ROOT/extensions/$ext" && npx --yes @vscode/vsce package --out "$ROOT/dist/$ext.vsix")
done
echo "vsix files in $ROOT/dist"
