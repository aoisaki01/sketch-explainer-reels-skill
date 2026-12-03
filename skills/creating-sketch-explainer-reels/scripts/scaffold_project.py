#!/usr/bin/env python3
"""Cross-platform scaffolder for creating-sketch-explainer-reels projects."""

import argparse
import json
import pathlib
import shutil


def main() -> None:
    parser = argparse.ArgumentParser(description="Scaffold a new sketch explainer Remotion project.")
    parser.add_argument("--target", required=True, help="Destination project directory path")
    parser.add_argument("--name", default="sketch-explainer-reel", help="package.json project slug")
    args = parser.parse_args()

    skill_root = pathlib.Path(__file__).resolve().parent.parent
    template_dir = skill_root / "template"
    target_dir = pathlib.Path(args.target).resolve()

    if not template_dir.exists():
        raise SystemExit(f"Bundled template directory not found: {template_dir}")

    if target_dir.exists() and any(target_dir.iterdir()):
        raise SystemExit(f"Target directory already exists and is not empty: {target_dir}")

    shutil.copytree(template_dir, target_dir)
    (target_dir / "voice").mkdir(parents=True, exist_ok=True)
    (target_dir / "out" / "stills").mkdir(parents=True, exist_ok=True)

    pkg_path = target_dir / "package.json"
    pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
    pkg["name"] = args.name
    pkg_path.write_text(json.dumps(pkg, indent=2) + "\n", encoding="utf-8")

    print(f"Scaffolded sketch explainer project -> {target_dir}")
    print("Next steps:")
    print(f"  cd \"{target_dir}\"")
    print("  npm install --no-audit --no-fund")


if __name__ == "__main__":
    main()
