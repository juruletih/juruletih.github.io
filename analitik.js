/* Analitik tanpa cookie (GoatCounter) dan pautan maklum balas.
   Kosong secara lalai: tiada apa-apa dimuat atau dihantar sehingga anda isi dua nilai di bawah.
   1) Daftar percuma di https://www.goatcounter.com, pilih kod (contoh "juruletih") dan isi KOD_GOATCOUNTER.
   2) Buat Google Form maklum balas dan tampal pautan ke PAUTAN_MAKLUMBALAS.
   Panduan penuh: ANALITIK-PANDUAN.md. Jangan letak data peribadi murid dalam borang. */
(function () {
  var KOD_GOATCOUNTER = "";
  var PAUTAN_MAKLUMBALAS = "";
  if (KOD_GOATCOUNTER && !/^(localhost|127\.)/.test(location.hostname)) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + KOD_GOATCOUNTER + ".goatcounter.com/count");
    document.head.appendChild(s);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var f = document.querySelector("footer");
    if (!f || (!KOD_GOATCOUNTER && !PAUTAN_MAKLUMBALAS) || f.querySelector("[data-analitik]")) return;
    var p = document.createElement("p");
    p.setAttribute("data-analitik", "1");
    p.style.cssText = "margin:8px 0 0;font-size:13px";
    if (PAUTAN_MAKLUMBALAS) {
      var a = document.createElement("a");
      a.href = PAUTAN_MAKLUMBALAS; a.textContent = "Beri maklum balas"; a.rel = "noopener";
      p.appendChild(a); p.appendChild(document.createTextNode(" · "));
    }
    p.appendChild(document.createTextNode(KOD_GOATCOUNTER ? "Laman ini mengira lawatan tanpa cookie dan tanpa data peribadi." : ""));
    f.appendChild(p);
  });
})();
