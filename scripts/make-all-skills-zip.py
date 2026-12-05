"""Builds the skill ZIPs in public/skills/ from the skill folders in content/skills.

Run after replacing skills with a new version:  python3 scripts/make-all-skills-zip.py

Writes one <skill>.zip per skill plus all-skills.zip. Every skill folder in every ZIP
gets its own copy of LICENSE, so unzipping into a skills folder leaves nothing loose.
"""
import json
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src = root / "content" / "skills"
out_dir = root / "public" / "skills"
license_bytes = (src / "LICENSE").read_bytes()


def entries(skill_id):
    """(path in zip, bytes) for every file of one skill, plus its LICENSE."""
    out = []
    for f in sorted((src / skill_id).rglob("*")):
        if f.is_file() and not f.name.startswith("."):
            out.append((str(f.relative_to(src)), f.read_bytes()))
    if not (src / skill_id / "LICENSE").exists():
        out.append((f"{skill_id}/LICENSE", license_bytes))
    return out


def write(path, items):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in items:
            info = zipfile.ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data)


ids = [entry["id"] for entry in json.loads((src / "catalog.json").read_text())]
everything = []
for skill_id in ids:
    items = entries(skill_id)
    write(out_dir / f"{skill_id}.zip", items)
    everything += items
write(out_dir / "all-skills.zip", everything)
print(f"Wrote {len(ids)} skill ZIPs and all-skills.zip to {out_dir.relative_to(root)}")
