# Cara kemas kini tarikh RPT

Disediakan oleh: JURULETIH

Tarikh tidak lagi tertanam dalam halaman. Sunting dua fail sahaja:

| Fail | Digunakan oleh | Pembolehubah |
|---|---|---|
| `data/rpt-murid.js` | `rpt/index.html` (senarai semak, T1–T5) | `DATA` |
| `data/rpt-t5.js` | `t5/index.html` ("Minggu ini") | `RPT` |

## Format `data/rpt-t5.js`
```js
const RPT=[
 {"minggu":"M2","mula":"2027-01-17","tamat":"2027-01-21","bab":1,
  "tajuk":"1.1 Ubahan Langsung","nota":"Baca nota 1.1, cuba latihan, kemudian kuiz 1.1.",
  "rentang":"17 Jan – 21 Jan"}
];
```
- `mula` dan `tamat` ditulis `TTTT-BB-HH`. Papar "Minggu ini" jika tarikh hari ini jatuh dalam `mula` hingga `tamat` (+2 hari, supaya hujung minggu masih dipaparkan).
- `bab` ialah nombor bab (0 jika tiada pautan bab).
- `rentang` ialah teks paparan; tulis sendiri supaya sepadan dengan `mula`/`tamat`.

## Format `data/rpt-murid.js`
Setiap tingkatan ialah satu objek dengan `t` (tingkatan), `kod`, `nama`, `catatan` dan senarai `baris`. Setiap baris mempunyai `m` (minggu), `a` (mula), `z` (tamat), `b` (bab), `t` (tajuk), `s` (ada slaid), `k` (ada kuiz). Salin baris sedia ada dan ubah.

## Sebelum menerbitkan
1. Ambil tarikh daripada **takwim akademik rasmi KPM bagi kumpulan negeri anda**. Takwim sedia ada: T2–T5 mengikut RPT 2026, T1 mengikut Kumpulan A (Kedah, Kelantan, Terengganu). Kumpulan B belum ada. Jangan agak atau salin tarikh 2026.
2. Jalankan `python3 alat/semak-pautan.py`. Amaran "semua tarikh RPT sudah lepas" hilang jika tarikh baharu telah dimasukkan.
3. Buka `/t5/` dan `/rpt/` dalam pelayar dan semak bahawa "Minggu ini" dan tab betul.
