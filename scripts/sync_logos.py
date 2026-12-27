"""自动同步新增/变更台标：规范化尺寸、写入 tv/、登记 channels.json。
Copyright cachemiao. SPDX-License-Identifier: GPL-2.0-only
"""
import argparse
import hashlib
import io
import json
import re
import shutil
import tempfile
from pathlib import Path

from PIL import Image

from catalog import ROOT, collect, inspect_png, key, report

CANVAS = (300, 180)
MARGIN = 2
DEFAULT_SOURCE = "国内4K频道台标包（公开 IPTV 图标库整理）"
DEFAULT_USAGE = "资源使用条件待维护者确认"
INBOX = "4K频道台标"


def clean_stem(stem):
    """移除开头的序号_前缀与超高清字样。"""
    return re.sub(r"^\d+_", "", stem).replace("超高清", "").strip()


def normalize_png(path):
    """裁剪透明留白并等比缩放至 300×180 透明画布；已合规时返回 False。"""
    with Image.open(path) as im:
        if im.format == "PNG" and im.size == CANVAS and getattr(im, "n_frames", 1) == 1:
            rgba = im.convert("RGBA")
            if rgba.getchannel("A").getextrema()[0] < 255:
                return False
        rgba = im.convert("RGBA")
        bbox = rgba.getchannel("A").getbbox()
        if bbox is None:
            raise ValueError(f"透明通道为空：{path.name}")
        left, top, right, bottom = bbox
        left, top = max(0, left - MARGIN), max(0, top - MARGIN)
        right, bottom = min(rgba.width, right + MARGIN), min(rgba.height, bottom + MARGIN)
        cropped = rgba.crop((left, top, right, bottom))
        max_w, max_h = CANVAS[0] - MARGIN * 2, CANVAS[1] - MARGIN * 2
        scale = min(max_w / cropped.width, max_h / cropped.height)
        size = (max(1, round(cropped.width * scale)), max(1, round(cropped.height * scale)))
        fitted = cropped.resize(size, Image.Resampling.LANCZOS)
        out = Image.new("RGBA", CANVAS, (0, 0, 0, 0))
        out.alpha_composite(fitted, ((CANVAS[0] - size[0]) // 2, (CANVAS[1] - size[1]) // 2))
        buffer = io.BytesIO()
        out.save(buffer, format="PNG", optimize=True)
        data = buffer.getvalue()
    path.write_bytes(data)
    return True


def make_id(name, filename, ids):
    normalized = key(name)
    slug = re.sub(r"[^a-z0-9]+", "-", normalized).strip("-") if name.isascii() else ""
    if not slug:
        slug = hashlib.sha256(key(filename).encode("utf-8")).hexdigest()[:16]
    identifier = "tv-" + slug
    if identifier in ids:
        identifier += "-" + hashlib.sha256(key(filename).encode("utf-8")).hexdigest()[:16]
    return identifier


def sync(root=ROOT, inbox=None, source=DEFAULT_SOURCE, usage=DEFAULT_USAGE):
    """返回同步结果；先在临时副本中完整校验，成功后才写入项目。"""
    root = Path(root)
    tv_dir = root / "tv"
    data_dir = root / "data"
    entries = json.loads((data_dir / "channels.json").read_text("utf-8"))
    ids = {e["id"] for e in entries}
    paths = {key(e["category"] + "/" + e["file"]) for e in entries}
    names = {(e["category"], key(n)) for e in entries for n in [e["name"], *e.get("aliases", [])]}
    added, normalized, skipped = [], [], []

    # 1) 若有待导入目录，规范化并移入 tv/（保持平铺结构）。
    inbox_dir = Path(inbox) if inbox else root / INBOX
    if inbox_dir.is_dir() and not inbox_dir.is_symlink():
        for path in sorted(inbox_dir.rglob("*")):
            if not path.is_file() or path.is_symlink():
                continue
            if path.name.startswith(".") or path.suffix.lower() != ".png":
                skipped.append({"file": path.name, "reason": "非 PNG 或隐藏文件，已排除"})
                continue
            filename = clean_stem(path.stem) + ".png"
            target = tv_dir / filename
            if target.exists():
                skipped.append({"file": path.name, "reason": "tv/ 已存在同名文件，跳过以免覆盖"})
                continue
            shutil.move(str(path), str(target))
            if normalize_png(target):
                normalized.append("tv/" + filename)

    # 2) 扫描 tv/ 中未登记的图片，登记到 channels.json。
    for path in sorted(tv_dir.iterdir()):
        if not path.is_file() or path.is_symlink():
            continue
        if path.name == ".gitkeep" or path.name.startswith(".") or path.suffix.lower() != ".png":
            continue
        resource = key("tv/" + path.name)
        name = clean_stem(path.stem)
        if resource in paths or ("tv", key(name)) in names:
            if resource not in paths:
                skipped.append({"file": "tv/" + path.name, "reason": "频道名称与已有台标冲突"})
            continue
        if normalize_png(path):
            normalized.append("tv/" + path.name)
        inspect_png(path)
        identifier = make_id(name, path.name, ids)
        entry = {
            "id": identifier, "name": name, "category": "tv", "file": path.name,
            "aliases": [], "source": source, "usage": usage,
        }
        ids.add(identifier)
        paths.add(resource)
        names.add(("tv", key(name)))
        entries.append(entry)
        added.append({"id": identifier, "name": name, "path": "/tv/" + path.name})

    # 3) 在临时副本中完整校验，避免破坏现有构建。
    content = json.dumps(entries, ensure_ascii=False, indent=2) + "\n"
    with tempfile.TemporaryDirectory(prefix="logo-sync-", dir=root) as temporary:
        staging = Path(temporary)
        for category in ("tv", "radio", "data"):
            if (root / category).is_dir():
                shutil.copytree(root / category, staging / category)
        (staging / "data/channels.json").write_text(content, "utf-8")
        _, errors, notices = collect(staging)
        report(errors, notices)
        if errors:
            raise ValueError("\n".join(errors))
    if added:
        temp_file = data_dir / "channels.json.tmp"
        temp_file.write_text(content, "utf-8")
        temp_file.replace(data_dir / "channels.json")
    result = {"added": added, "normalized": sorted(set(normalized)), "skipped": skipped,
              "total": len(entries)}
    print(json.dumps(result, ensure_ascii=False))
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inbox", type=Path, default=None, help="待导入目录（默认 4K频道台标/）")
    parser.add_argument("--source", default=DEFAULT_SOURCE)
    parser.add_argument("--usage", default=DEFAULT_USAGE)
    args = parser.parse_args()
    sync(inbox=args.inbox, source=args.source, usage=args.usage)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError) as exc:
        print(f"同步失败：{exc}")
        raise SystemExit(1)
