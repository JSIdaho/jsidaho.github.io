"""Assemble a bounded, verified binary upload without transcoding."""
from pathlib import Path
import hashlib
import json
import re
import shutil

root = Path(".media-ingest")
request = root / "request.json"
data = json.loads(request.read_text(encoding="utf-8"))
files = data["files"]
if not isinstance(files, list) or len(files) != 2:
    raise ValueError("Expected two files")
for index, data in enumerate(files, 2):
    name = data["filename"]
    if not isinstance(name, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,150}\.mp4", name):
        raise ValueError("Invalid MP4 filename")
    size = data["size"]
    sha = data["sha256"]
    parts = data["parts"]
    if type(size) is not int or not 1 <= size <= 90 * 1024 * 1024:
        raise ValueError("File exceeds the 90 MiB ingest limit")
    if not isinstance(sha, str) or not re.fullmatch(r"[a-f0-9]{64}", sha):
        raise ValueError("Invalid SHA-256")
    if not isinstance(parts, list) or not 1 <= len(parts) <= 30:
        raise ValueError("Invalid part count")
    if parts != [f"v{index}-part-{i:04d}.bin" for i in range(len(parts))]:
        raise ValueError("Parts must have consecutive, safe filenames")
    destination = Path("training/video-direct") / name
    destination.parent.mkdir(parents=True, exist_ok=True)
    temp = destination.with_suffix(".mp4.partial")
    digest = hashlib.sha256()
    total = 0
    try:
        with temp.open("wb") as output:
            for part in parts:
                path = root / part
                if path.is_symlink() or not path.is_file() or not 1 <= path.stat().st_size <= 8 * 1024 * 1024:
                    raise ValueError(f"Invalid part: {part}")
                with path.open("rb") as source:
                    while block := source.read(1024 * 1024):
                        total += len(block)
                        if total > size:
                            raise ValueError("Input exceeds expected size")
                        digest.update(block)
                        output.write(block)
        if total != size or digest.hexdigest() != sha:
            raise ValueError("Size or SHA-256 mismatch")
        temp.replace(destination)
        print(f"Verified {destination}: {total} bytes SHA-256 {digest.hexdigest()}")
        for part in parts:
            (root / part).unlink()
    finally:
        temp.unlink(missing_ok=True)
request.unlink()
