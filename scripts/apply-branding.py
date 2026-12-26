#!/usr/bin/env python3
"""Apply SourceCode branding to a Code-OSS (microsoft/vscode) checkout.

Usage:
    python3 scripts/apply-branding.py /path/to/vscode-checkout [--dry-run]

What it does:
  - merges this repo's product.json over the checkout's product.json
    (name, app name, data folder, protocol, bundle id, ...)
  - strips AI branding: removes the built-in Copilot/chat extension
    entries from product.json builtInExtensions if present
  - copies the SourceCode theme + welcome extensions into the
    checkout's extensions/ folder as built-in extensions

It does not download or build anything. Building is the upstream
Code-OSS process; see docs/FORKING.md.
"""
import json
import os
import shutil
import sys

AI_MARKERS = ("copilot", "inline-chat", "chat-extension", "vscode-chat")


def main() -> int:
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    dry = "--dry-run" in sys.argv
    if len(args) != 1:
        print(__doc__)
        return 2
    checkout = os.path.abspath(args[0])
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    product_path = os.path.join(checkout, "product.json")
    if not os.path.exists(product_path):
        print(f"no product.json in {checkout} - is that a Code-OSS checkout?")
        return 1

    with open(os.path.join(root, "product.json")) as f:
        branding = json.load(f)
    with open(product_path) as f:
        product = json.load(f)

    before = dict(product)
    product.update(branding)

    # no AI: drop any built-in extension that looks like Copilot/chat/AI
    built_ins = product.get("builtInExtensions") or []
    kept = [
        e for e in built_ins
        if not any(m in json.dumps(e).lower() for m in AI_MARKERS)
    ]
    removed = len(built_ins) - len(kept)
    product["builtInExtensions"] = kept

    changed = [k for k in product if before.get(k) != product[k]]
    print("branding keys applied:", ", ".join(sorted(changed)) or "none")
    print(f"AI built-in extensions removed: {removed}")

    for ext in ("sourcecode-theme", "sourcecode-welcome"):
        src = os.path.join(root, "extensions", ext)
        dst = os.path.join(checkout, "extensions", ext)
        print(f"{'[dry-run] copy' if dry else 'copy'} {src} -> {dst}")
        if not dry:
            if os.path.exists(dst):
                shutil.rmtree(dst)
            shutil.copytree(src, dst)

    if dry:
        print("[dry-run] product.json not written")
    else:
        with open(product_path, "w") as f:
            json.dump(product, f, indent="\t")
            f.write("\n")
        print("wrote", product_path)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
