# Senarai kemas kini tahunan (sebelum sekolah dibuka)

Disediakan oleh: JURULETIH

1. **Tarikh RPT.** Sunting `data/rpt-t5.js` ("Minggu ini") dan `data/rpt-murid.js` (senarai semak T1–T5). Panduan: `data/RPT-PANDUAN.md`. Tarikh sedia ada: T2–T5 mengikut RPT 2026; T1 mengikut takwim 2027 Kumpulan A sahaja. Kumpulan B belum ada. Sahkan dengan takwim sekolah, jangan agak.
2. **Jalankan semakan:** `python3 alat/semak-pautan.py --luar`. Betulkan setiap RALAT. AMARAN tarikh bermakna jadual sudah lepas.
3. **Pautan luar:** sahkan repo `guru`, `btmatt1-3`, `ukmatt1-3`, `alat-interaktif-matematik-t1` masih terbit. Skrip memeriksa HTTP, tetapi hanya apabila ada rangkaian.
4. **Google Forms:** skrip mengesan borang ditutup dan pautan 404. Ia tidak dapat mengesan borang yang dipindah akaun. Uji sampel sendiri.
5. **Kemas kini** tarikh "Kemas kini" pada `index.html`.
6. **Status KP2027:** semak semula bahan penataran (`kp2027/t1/penataran/`) terhadap arahan terkini BPK/PPD sebelum dikongsi.
7. **Semakan bank latihan:** jalankan `python3 alat/semak-bank.py` dan beri `SEMAKAN-RAKAN-GURU.md` kepada seorang guru Matematik lain.
8. **Data murid:** pastikan tiada nama, No. KP atau markah yang boleh mengenal pasti murid dalam mana-mana fail.

## Rangka siap, menunggu input anda
- Analitik dan maklum balas: isi dua nilai dalam `analitik.js` (lihat `ANALITIK-PANDUAN.md`). Kosong = tiada data dihantar.
- Pengesahan Casio fx-570EX: `bahan/panduan-casio-ex/SEMAKAN-KALKULATOR.md`.
- Tarikh RPT 2027 T2–T5 dan Kumpulan B: perlu daripada takwim rasmi.

## Belum dibuat (perlu keputusan atau akaun anda)
- Penyatuan CSS 457 halaman dan buang PDF berganda: perubahan besar, patut dibuat ikut tingkatan dengan semakan visual.
- Satu halaman masih memuat Bricolage Grotesque/Figtree dari Google (semak `grep -rl fonts.googleapis`). Fon Hanken Grotesk dan Manrope sudah dihoskan sendiri dalam `fonts/`.
- `sitemap.xml` dijana sekali; jana semula selepas tambah halaman besar.
- Pengesahan urutan butang Casio fx-570EX: perlu kalkulator sebenar.
