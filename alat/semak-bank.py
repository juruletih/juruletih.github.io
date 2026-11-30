#!/usr/bin/env python3
"""Semakan struktur dan kekonsistenan item objektif dalam bank latihan (bank-bab*.html).

Guna:  python3 alat/semak-bank.py            (laporan ringkas)
       python3 alat/semak-bank.py --sampel 10 (jana senarai semakan rakan guru, 10% item rawak, benih tetap)

Ini BUKAN pengesahan matematik. Ia hanya mengesan kesilapan struktur dan ketidakselarasan antara
jawapan bertanda dengan penyelesaian. Semakan oleh guru lain tetap diperlukan.

Catatan 30 Nov 2026: 38 isu yang dikesan pada larian pertama (7372 item) semuanya disemak secara manual
dan ialah amaran palsu (komplemen kebarangkalian, petua rantai, istilah dalam langkah kerja).
Anggap isu baharu sebagai petunjuk untuk disemak, bukan bukti kesilapan.
"""
import os, re, sys, html, random, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
strip = lambda x: html.unescape(re.sub(r"<[^>]+>", " ", x)).strip()
norm = lambda x: re.sub(r"[\s ]+", "", x).lower()

items, masalah = [], []
for p in sorted(glob.glob(os.path.join(ROOT, "t*", "*", "bank-bab*.html"))):
    rel = os.path.relpath(p, ROOT)
    s = open(p, encoding="utf8", errors="ignore").read()
    for m in re.finditer(r'<div class="bq" data-a="(\d+)">(.*?)<div class="jwb">(.*?)</div></div>(?=<div class="bq"|<h[23]|<script|$)', s, re.S):
        a, depan, jwb = int(m.group(1)), m.group(2), m.group(3)
        no = strip(re.search(r'class="no">(.*?)</span>', depan, re.S).group(1)) if 'class="no"' in depan else "?"
        opts = [strip(x) for x in re.findall(r"<label>.*?</label>", depan, re.S)]
        jw = strip(jwb)
        items.append((rel, no, strip(re.search(r'class="st">(.*?)</div>', depan, re.S).group(1)) if 'class="st"' in depan else ""))
        if not opts:
            continue  # item struktur/subjektif, bukan objektif
        if a >= len(opts):
            masalah.append((rel, no, f"data-a={a} di luar {len(opts)} pilihan"))
            continue
        if len(set(norm(o) for o in opts)) < len(opts):
            masalah.append((rel, no, "pilihan berganda sama"))
        if not jw or len(jw) < 5:
            masalah.append((rel, no, "tiada penyelesaian"))
            continue
        betul = norm(opts[a])
        lain = [o for i, o in enumerate(opts) if i != a and len(norm(o)) >= 3 and norm(o) in norm(jw) and norm(o) not in betul]
        if betul and len(betul) >= 3 and betul not in norm(jw) and lain:
            masalah.append((rel, no, f"penyelesaian menyebut pilihan lain ({lain[0][:30]}) tetapi bukan jawapan bertanda ({opts[a][:30]})"))

if "--sampel" in sys.argv:
    k = int(sys.argv[sys.argv.index("--sampel") + 1])
    random.seed(2027)
    print("# Senarai semakan rakan guru (sampel rawak, tanpa data murid)\n")
    by = {}
    for r, n, t in items:
        by.setdefault(r.split("/")[0], []).append((r, n, t))
    for tk, lst in sorted(by.items()):
        pick = sorted(random.sample(lst, max(1, len(lst) * k // 100)))
        print(f"\n## {tk.upper()} ({len(pick)} daripada {len(lst)} item)\n")
        print("| Fail | No. | Soalan (ringkas) | Betul? | Catatan |\n|---|---|---|---|---|")
        for r, n, t in pick:
            print(f"| {r} | {n} | {t[:60].replace('|','/')} |  |  |")
    sys.exit(0)

print(f"Item bank dikesan: {len(items)}   Isu untuk disemak: {len(masalah)}")
for r, n, x in masalah:
    print(f"{r} no.{n}: {x}")
