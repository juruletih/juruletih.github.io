/**
 * Penerima komen untuk laman murid dan laman guru (komen.js).
 * Disediakan oleh: JURULETIH
 * Pasang: lihat KOMEN-PANDUAN.md. Tampal kod ini dalam Extensions > Apps Script
 * pada Google Sheet baharu, kemudian Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone).
 */
var NAMA_TAB = "Komen";
var HAD_SEJAM = 60;              // had komen sejam untuk semua pengguna (halang spam)
var EMEL_MAKLUMAN = "";          // isi e-mel anda jika mahu dimaklumkan setiap komen baharu; kosong = tiada e-mel

var PERANAN = ["Murid", "Ibu bapa / penjaga", "Guru", "Lain-lain"];
var JENIS = ["Pautan tidak boleh dibuka", "Jawapan atau kandungan salah", "Paparan rosak di telefon/komputer",
  "Cadangan bahan baharu", "Pertanyaan", "Lain-lain"];

function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.hp) return balas_({ ok: true });                 // perangkap bot
    var mesej = bersih_(d.mesej, 1000);
    if (mesej.length < 10) return balas_({ ok: false, ralat: "pendek" });

    var cache = CacheService.getScriptCache();
    var kunci = "kiraan-" + Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyyMMddHH");
    var n = Number(cache.get(kunci) || 0);
    if (n >= HAD_SEJAM) return balas_({ ok: false, ralat: "sibuk" });
    cache.put(kunci, String(n + 1), 3600);

    var baris = [
      new Date(),
      d.laman === "guru" ? "guru" : (d.laman === "murid" ? "murid" : "lain"),
      PERANAN.indexOf(d.peranan) >= 0 ? d.peranan : "Lain-lain",
      JENIS.indexOf(d.jenis) >= 0 ? d.jenis : "Lain-lain",
      bersih_(d.halaman, 200),
      mesej,
      bersih_(d.url, 300),
      "Baharu"
    ];

    var kunciSheet = LockService.getScriptLock();
    kunciSheet.waitLock(10000);
    try { helaian_().appendRow(baris); } finally { kunciSheet.releaseLock(); }

    if (EMEL_MAKLUMAN) {
      MailApp.sendEmail(EMEL_MAKLUMAN, "[Komen laman " + baris[1] + "] " + baris[3],
        "Peranan: " + baris[2] + "\nHalaman: " + baris[4] + "\nURL: " + baris[6] + "\n\n" + mesej);
    }
    return balas_({ ok: true });
  } catch (err) {
    return balas_({ ok: false, ralat: "pelayan" });
  }
}

function doGet() {
  return balas_({ ok: true, info: "Penerima komen aktif." });
}

/* Buang aksara kawalan, sekat formula (=, +, -, @) dan sorok corak No. KP. */
function bersih_(v, had) {
  var s = String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, had);
  s = s.replace(/\b\d{6}-?\d{2}-?\d{4}\b/g, "[No. KP dipadam]");
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function helaian_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(NAMA_TAB);
  if (!sh) {
    sh = ss.insertSheet(NAMA_TAB);
    sh.appendRow(["Masa", "Laman", "Peranan", "Jenis", "Halaman berkaitan", "Komen", "URL", "Status"]);
    sh.setFrozenRows(1);
    sh.getRange("H2:H").setDataValidation(SpreadsheetApp.newDataValidation()
      .requireValueInList(["Baharu", "Dalam tindakan", "Selesai", "Abai"], true).build());
  }
  return sh;
}

function balas_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* Jalankan sekali dari editor untuk cipta tab dan beri kebenaran. */
function sediakan() { helaian_(); }
