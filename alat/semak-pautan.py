#!/usr/bin/env python3
"""Semakan kualiti laman JURULETIH.

Guna:  python3 alat/semak-pautan.py            (semakan dalaman, pantas, tanpa rangkaian)
       python3 alat/semak-pautan.py --luar     (juga semak pautan juruletih.github.io dan Google Forms)

Semakan dalaman: pautan href/src yang rosak, <title>, lang, viewport, dan tarikh RPT tamat tempoh.
Kod keluar 1 jika ada ralat, supaya boleh dipakai dalam GitHub Actions.
"""
import os, re, sys, urllib.request, urllib.error, collections, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LUAR = "--luar" in sys.argv
ralat, amaran = [], []
luar = collections.defaultdict(set)

for dp, dn, fn in os.walk(ROOT):
    dn[:] = [d for d in dn if d not in (".git", "alat", ".github")]
    for f in fn:
        if not f.endswith(".html"):
            continue
        p = os.path.join(dp, f)
        rel = os.path.relpath(p, ROOT)
        s = open(p, encoding="utf8", errors="ignore").read()
        if "<title>" not in s:
            ralat.append(f"{rel}: tiada <title>")
        if not re.search(r"<html[^>]*\blang=", s):
            ralat.append(f"{rel}: tiada atribut lang")
        if not re.search(r"name=[\"']?viewport", s) and rel != os.path.join("bahan", "nota-galus", "nota.html"):
            amaran.append(f"{rel}: tiada meta viewport")
        for m in re.finditer(r"(?:href|src)=[\"']([^\"'#]+)", s):
            u = m.group(1).strip()
            if u.startswith(("mailto:", "data:", "javascript:", "tel:")) or "${" in u or "'+" in u or u.endswith("0"):
                if not (u.endswith("0") and not u.startswith(("http", "mailto:"))):
                    continue
            if u.startswith("http"):
                if "juruletih.github.io" in u or "docs.google.com/forms" in u:
                    luar[u.split("#")[0]].add(rel)
                continue
            if u.endswith("0") and "bab0" in u:  # dibina oleh JS (contoh t5/index.html)
                continue
            if u.startswith("/"):
                t = os.path.normpath(os.path.join(ROOT, u.lstrip("/").split("?")[0]))
            else:
                t = os.path.normpath(os.path.join(os.path.dirname(p), u.split("?")[0]))
            if not (os.path.exists(t) or os.path.exists(os.path.join(t, "index.html"))):
                ralat.append(f"{rel}: pautan rosak -> {u}")

if LUAR:
    for u, halaman in sorted(luar.items()):
        try:
            r = urllib.request.Request(u, headers={"User-Agent": "semak-pautan"})
            with urllib.request.urlopen(r, timeout=20) as resp:
                kod = resp.status
                if "docs.google.com/forms" in u and b"no longer accepting" in resp.read(200000).lower():
                    ralat.append(f"Borang ditutup: {u} (dalam {sorted(halaman)[0]})")
        except urllib.error.HTTPError as e:
            ralat.append(f"HTTP {e.code}: {u} (dalam {sorted(halaman)[0]})")
        except Exception as e:
            amaran.append(f"Tidak dapat capai {u}: {e}")

# Tarikh RPT tamat tempoh (satu pasang tarikh akhir per fail)
hari = datetime.date.today().isoformat()
for rel in ("t5/index.html", "rpt/index.html"):
    s = open(os.path.join(ROOT, rel), encoding="utf8").read()
    tarikh = re.findall(r"20\d\d-\d\d-\d\d", s)
    if tarikh and max(tarikh) < hari:
        amaran.append(f"{rel}: semua tarikh RPT sudah lepas (terakhir {max(tarikh)}), kemas kini tarikh")

print(f"Ralat: {len(ralat)}  Amaran: {len(amaran)}  Pautan luar disemak: {len(luar) if LUAR else 'tidak (guna --luar)'}")
for x in ralat:
    print("RALAT  ", x)
for x in amaran:
    print("AMARAN ", x)
sys.exit(1 if ralat else 0)
