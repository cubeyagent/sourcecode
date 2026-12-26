#!/bin/sh
# SourceCode installer: mods an existing VS Code / VSCodium / Code-OSS.
# Copies the SourceCode theme + welcome extensions into the editor's
# extensions folder. No AI features are installed or enabled.
set -eu

DRY_RUN=0
MERGE_SETTINGS=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=1 ;;
    --settings) MERGE_SETTINGS=1 ;;
    *) echo "unknown option: $arg" >&2; exit 2 ;;
  esac
done

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)

# editor name -> extensions dir + settings file (relative to $HOME)
detect_editor() {
  if command -v code >/dev/null 2>&1; then
    echo "code .vscode/extensions .config/Code/User/settings.json"
  elif command -v codium >/dev/null 2>&1; then
    echo "codium .vscode-oss/extensions .config/VSCodium/User/settings.json"
  elif command -v code-oss >/dev/null 2>&1; then
    echo "code-oss .vscode-oss/extensions .config/Code - OSS/User/settings.json"
  else
    # no CLI found: fall back to the most common folder if it exists
    if [ -d "$HOME/.vscode" ]; then
      echo "code .vscode/extensions .config/Code/User/settings.json"
    elif [ -d "$HOME/.vscode-oss" ]; then
      echo "codium .vscode-oss/extensions .config/VSCodium/User/settings.json"
    fi
  fi
}

FOUND=$(detect_editor)
if [ -z "$FOUND" ]; then
  echo "no VS Code / VSCodium / Code-OSS found." >&2
  echo "install one first, then run ./install.sh again." >&2
  exit 1
fi
set -- $FOUND
EDITOR=$1
EXT_DIR="$HOME/$2"
SETTINGS_FILE="$HOME/$3"
echo "editor: $EDITOR"
echo "extensions dir: $EXT_DIR"

for ext in sourcecode-theme sourcecode-welcome; do
  src="$ROOT/extensions/$ext"
  dst="$EXT_DIR/dotzyagent.$ext-0.1.0"
  if [ "$DRY_RUN" = 1 ]; then
    echo "[dry-run] copy $src -> $dst"
  else
    mkdir -p "$EXT_DIR"
    rm -rf "$dst"
    cp -R "$src" "$dst"
    echo "installed $ext"
  fi
done

if [ "$MERGE_SETTINGS" = 1 ]; then
  if [ "$DRY_RUN" = 1 ]; then
    echo "[dry-run] merge settings/sourcecode-settings.json into $SETTINGS_FILE"
  else
    mkdir -p "$(dirname -- "$SETTINGS_FILE")"
    python3 - "$ROOT/settings/sourcecode-settings.json" "$SETTINGS_FILE" <<'PY'
import json, os, sys
src, dst = sys.argv[1], sys.argv[2]
with open(src) as f:
    new = json.load(f)
old = {}
if os.path.exists(dst):
    try:
        with open(dst) as f:
            old = json.load(f)
    except Exception:
        print("existing settings not plain JSON, leaving them untouched")
        sys.exit(0)
old.update(new)
with open(dst, "w") as f:
    json.dump(old, f, indent=2)
    f.write("\n")
print("settings merged:", dst)
PY
  fi
fi

echo "done. restart $EDITOR and pick 'SourceCode Dark' as color theme."
