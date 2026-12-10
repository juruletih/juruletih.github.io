# Memasang ruang komen laman murid dan laman guru (15 minit)

Disediakan oleh: JURULETIH · Kemas kini: Disember 2026

Ruang komen ada di bahagian bawah laman murid (`/`) dan laman guru (`/guru/`). Komen **tidak dipaparkan secara awam**. Setiap komen masuk sebagai satu baris dalam Google Sheet anda. Sebelum langkah di bawah dibuat, bahagian komen tidak kelihatan kepada pengguna.

## Fail

| Fail | Fungsi |
|---|---|
| `komen.js` | Borang komen. Satu fail dikongsi oleh laman murid dan laman guru (repo `guru` memuatkan `/komen.js` dari repo ini). |
| `komen-apps-script.gs` | Penerima komen dalam Google Apps Script yang menulis ke Google Sheet. |

## Langkah

1. Buat Google Sheet baharu, contohnya `Komen Laman JURULETIH`. Guna akaun yang anda kawal (lebih baik akaun peribadi atau akaun DELIMa yang membenarkan Web App "Anyone").
2. Dalam Sheet: **Extensions > Apps Script**. Padam kod asal dan tampal semua isi `komen-apps-script.gs`. Simpan.
3. Pilih fungsi `sediakan` dan tekan **Run**. Beri kebenaran yang diminta. Tab `Komen` akan dicipta.
4. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Tekan Deploy dan salin URL yang berakhir dengan `/exec`.
5. Buka URL itu dalam pelayar. Anda patut nampak `{"ok":true,"info":"Penerima komen aktif."}`.
6. Dalam `komen.js`, isi `var URL_KOMEN = "https://script.google.com/macros/s/.../exec";` dan gabungkan ke cabang utama.
7. Uji: buka laman murid, hantar satu komen, dan semak baris baharu dalam Sheet. Ulang untuk laman guru.

Mahu lihat rupa borang sebelum langkah 6? Buka `https://juruletih.github.io/?komen=uji` atau `https://juruletih.github.io/guru/?komen=uji`. Mod uji tidak menghantar apa-apa.

## Pilihan

- **Makluman e-mel:** isi `EMEL_MAKLUMAN` dalam Apps Script, kemudian **Deploy > Manage deployments > Edit > Version: New version**. Setiap perubahan kod Apps Script perlu versi baharu; URL kekal sama.
- **Had spam:** `HAD_SEJAM` (lalai 60 komen sejam untuk semua pengguna).
- **Tambah ke halaman lain:** letak `<section id="komen" data-laman="murid"></section>` sebelum `<footer>` dan `<script src="/komen.js" defer></script>` dalam `<head>`. URL halaman direkod secara automatik.

## Perlindungan data

- Borang tidak meminta nama, e-mel, No. KP atau sekolah. Amaran dipaparkan di atas borang.
- Borang menolak teks yang berupa No. KP. Apps Script juga menggantikan corak No. KP dengan `[No. KP dipadam]` jika terlepas.
- Teks yang bermula dengan `=`, `+`, `-` atau `@` disimpan sebagai teks biasa (halang suntikan formula).
- Murid masih boleh menulis nama dalam komen. Padam baris tersebut atau ubah status kepada `Abai` dan padam isinya.

## Rutin cadangan

Semak tab `Komen` seminggu sekali. Tukar lajur Status: `Baharu` → `Dalam tindakan` → `Selesai`. Bilangan komen dan masa penyelesaian boleh dipakai dalam laporan.
