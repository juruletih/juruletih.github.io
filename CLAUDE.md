# Arahan untuk Claude

## Peraturan wajib
- **Nama pengarang/penyedia:** sentiasa guna **JURULETIH**. Jangan tulis "Cg Din", nama penuh pemilik atau nama sekolah dalam bahan, kaki laman, tajuk halaman, metadata atau fail Word/PDF yang dijana.
- Contoh kaki laman: `Disediakan oleh: JURULETIH · Kemas kini: <tarikh>`.
- Jangan masukkan nama, No. KP atau markah yang boleh mengenal pasti murid; guna kod atau data tanpa nama.
- Ini laman **awam** (GitHub Pages). Jangan letak pautan Google Drive peribadi, ID templat, data murid atau bahan KP2027 yang belum diterbitkan rasmi tanpa label "Bahan olahan Jurulatih Utama, bukan bahan rasmi BPK".

## Struktur
- `t1/`–`t5/`: hab tingkatan (Matematik `mt*`, Matematik Tambahan `am*`, PT3 `mpt3`).
- `kp2027/`, `timss/`, `pisa/`, `rpt/`, `bahan/`: modul khas, latihan antarabangsa, RPT dan alat interaktif.
- `data/`: data RPT (lihat `data/RPT-PANDUAN.md`). `fonts/`: fon setempat (jangan guna CDN luar).
- Halaman baharu patut ditambah ke `sitemap.xml` dan dipautkan dari hab tingkatan.

## Semakan sebelum komit
```bash
python3 alat/semak-pautan.py
```
```bash
python3 alat/semak-bank.py
```
- `semak-pautan.py` mesti 0 ralat. `semak-bank.py` memberi amaran untuk disemak manusia (ada amaran sedia ada; jangan tambah yang baharu). GitHub Actions menjalankan `semak-pautan.py` pada setiap PR.
- Senarai kerja tahunan: `KEMAS-KINI-TAHUNAN.md`. Analitik: `ANALITIK-PANDUAN.md`.
