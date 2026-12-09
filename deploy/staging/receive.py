#!/usr/bin/python3
"""Forced SSH command for installing a verified Ruang Redaksi staging archive."""
import fcntl
import hashlib
import http.client
import io
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time

ROOT = Path("/srv/ruang-redaksi-staging")
RELEASES = ROOT / "releases"
SERVICE = "ruang-redaksi-staging.service"
DOMAIN = "staging-dashboard-tim.pandanganjogja.com"
LIMIT = 20 * 1024 * 1024


def unpack(data, destination):
    required = {"dist/index.html", "server/start.js"}
    total = 0
    files = set()
    with tarfile.open(fileobj=io.BytesIO(data), mode="r:gz") as archive:
        for item in archive:
            if item.isdir() and item.name in {"server", "dist", "dist/assets"}:
                continue
            if not item.isfile() or item.name in files:
                raise ValueError("Entri arsip tidak valid.")
            if not re.fullmatch(r"(server/start\.js|dist/(assets/)?[A-Za-z0-9_][A-Za-z0-9_.-]*|backup\.js|ruang-redaksi\.(env|service))", item.name):
                raise ValueError("Berkas di luar daftar rilis.")
            files.add(item.name)
            total += item.size
            if total > 4 * LIMIT or len(files) > 1000:
                raise ValueError("Arsip terlalu besar.")
            if item.name.startswith(("dist/", "server/")):
                target = destination / item.name
                target.parent.mkdir(exist_ok=True, parents=True)
                with archive.extractfile(item) as src, target.open("xb") as dst:
                    shutil.copyfileobj(src, dst)
    if not required <= files:
        raise ValueError("Paket aplikasi tidak lengkap.")


def ready():
    for _ in range(25):
        try:
            for path in ("/healthz", "/api/session"):
                conn = http.client.HTTPConnection("127.0.0.1", 4440, timeout=2)
                try:
                    conn.request("GET", path, headers={"Host": DOMAIN})
                    response = conn.getresponse()
                    if response.status != 200:
                        raise ValueError("Endpoint belum siap.")
                    if path == "/api/session":
                        session = json.load(response)
                        if not session.get("clientId") or not session.get("nonce"):
                            raise ValueError("Sesi belum siap.")
                finally:
                    conn.close()
            return
        except (OSError, ValueError, http.client.HTTPException):
            time.sleep(0.5)
    raise RuntimeError("Staging gagal pemeriksaan kesiapan.")


def switch(target):
    link = ROOT / "next"
    link.unlink(missing_ok=True)
    link.symlink_to(target)
    link.replace(ROOT / "current")


def restart():
    subprocess.run(["sudo", "-n", "/usr/bin/systemctl", "restart", SERVICE], check=True)


def main():
    match = re.fullmatch(r"stage ([1-9][0-9]{0,19}) ([a-f0-9]{40}) ([a-f0-9]{64})", os.getenv("SSH_ORIGINAL_COMMAND", ""))
    if not match:
        raise ValueError("Perintah deployment tidak valid.")
    run, commit, digest = match.groups()
    data = sys.stdin.buffer.read(LIMIT + 1)
    if len(data) > LIMIT or hashlib.sha256(data).hexdigest() != digest:
        raise ValueError("Checksum paket tidak cocok.")
    os.umask(0o022)
    with (ROOT / ".deploy.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        current = ROOT / "current"
        old = current.resolve(strict=True) if current.is_symlink() else None
        if old and int(old.name.split("-", 1)[0]) > int(run):
            raise RuntimeError("Deployment lebih baru sudah aktif.")
        release = RELEASES / f"{run}-{commit}-{digest[:12]}"
        if not release.exists():
            with tempfile.TemporaryDirectory(dir=RELEASES) as temp:
                candidate = Path(temp) / "package"
                candidate.mkdir(mode=0o755)
                unpack(data, candidate)
                candidate.rename(release)
        if old != release:
            switch(release)
            try:
                restart()
                ready()
            except Exception:
                if old:
                    switch(old)
                    restart()
                    ready()
                else:
                    current.unlink()
                raise
        else:
            ready()
        previous = sorted((p for p in RELEASES.iterdir() if p.is_dir() and p != release and re.fullmatch(r"[0-9]+-[a-f0-9]{40}-[a-f0-9]{12}", p.name)),
                          key=lambda p: int(p.name.split("-", 1)[0]), reverse=True)
        for entry in previous[2:]:
            shutil.rmtree(entry)
        print(f"Staging aktif: {commit}")


if __name__ == "__main__":
    main()
