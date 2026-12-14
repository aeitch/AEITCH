#!/usr/bin/env python3
"""Make web-sized WebP copies of AEITCH photos.

Usage (from the repo root):
    python3 playbook/toolkit/optimize-images.py SRC [SRC ...] [--max 1400] [--out public/life/web]

Each SRC (file or folder) under public/life/ is written to
public/life/web/<same sub-path>.webp. Originals are never touched.
"""
import argparse
import sys
from pathlib import Path

from PIL import Image, ImageOps

EXTS = {".jpg", ".jpeg", ".png"}


def convert(src: Path, root: Path, out_root: Path, max_side: int, quality: int) -> None:
    rel = src.relative_to(root).with_suffix(".webp")
    dest = out_root / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        im.thumbnail((max_side, max_side), Image.LANCZOS)
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "A" in im.getbands() else "RGB")
        im.save(dest, "WEBP", quality=quality, method=6)
    print(f"{src} ({src.stat().st_size // 1024} KB) -> {dest} ({dest.stat().st_size // 1024} KB)")


def main() -> int:
    p = argparse.ArgumentParser()
    p.add_argument("sources", nargs="+")
    p.add_argument("--root", default="public/life")
    p.add_argument("--out", default="public/life/web")
    p.add_argument("--max", type=int, default=1400)
    p.add_argument("--quality", type=int, default=78)
    a = p.parse_args()
    root, out_root = Path(a.root), Path(a.out)
    for s in a.sources:
        s = Path(s)
        files = [s] if s.is_file() else sorted(f for f in s.rglob("*") if f.suffix.lower() in EXTS)
        for f in files:
            if out_root in f.parents:
                continue
            convert(f, root, out_root, a.max, a.quality)
    return 0


if __name__ == "__main__":
    sys.exit(main())
