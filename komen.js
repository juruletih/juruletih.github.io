/* Ruang komen / lapor masalah untuk laman murid dan laman guru.
   Disediakan oleh: JURULETIH
   - Komen TIDAK dipaparkan secara awam. Ia dihantar terus ke Google Sheet peribadi JURULETIH
     melalui Google Apps Script (lihat KOMEN-PANDUAN.md dan komen-apps-script.gs).
   - Kosong secara lalai: bahagian komen tidak dipaparkan sehingga URL_KOMEN diisi.
   - Uji paparan tanpa menghantar apa-apa: tambah ?komen=uji pada alamat laman.
   - Cara pasang pada halaman: <section id="komen" data-laman="murid"></section> dan
     <script src="/komen.js" defer></script> */
(function () {
  var URL_KOMEN = ""; // tampal URL Web App Apps Script (berakhir dengan /exec)
  var HAD_AKSARA = 1000;

  function el(tag, attrs, teks) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (teks) e.textContent = teks;
    return e;
  }

  function pilihan(nama, label, senarai) {
    var w = el("label", { "class": "km-f" });
    w.appendChild(el("span", {}, label));
    var s = el("select", { name: nama, required: "" });
    s.appendChild(el("option", { value: "" }, "Pilih…"));
    senarai.forEach(function (v) { s.appendChild(el("option", { value: v }, v)); });
    w.appendChild(s);
    return w;
  }

  function bina(sek) {
    var uji = /[?&]komen=uji\b/.test(location.search);
    if (!URL_KOMEN && !uji) return;
    var laman = sek.getAttribute("data-laman") || "umum";
    var murid = laman === "murid";

    var css = el("style");
    css.textContent =
      "#komen{margin-top:36px}" +
      "#komen .km-box{background:var(--card,#fff);border:1px solid var(--line,#ddd);border-radius:16px;padding:18px}" +
      "#komen h2{margin:0 0 6px}" +
      "#komen .km-p{margin:0 0 14px;color:var(--muted,#555);font-size:15px}" +
      "#komen .km-amaran{margin:0 0 14px;padding:10px 12px;border-radius:12px;background:var(--panel,#eef);font-size:14px}" +
      "#komen .km-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}" +
      "#komen .km-f{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600}" +
      "#komen .km-penuh{grid-column:1/-1}" +
      "#komen select,#komen input,#komen textarea{font:inherit;font-weight:400;font-size:16px;padding:9px 10px;border-radius:10px;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:var(--ink,#111);width:100%}" +
      "#komen textarea{min-height:110px;resize:vertical}" +
      "#komen select:focus-visible,#komen input:focus-visible,#komen textarea:focus-visible,#komen button:focus-visible{outline:3px solid var(--navy,#335);outline-offset:1px}" +
      "#komen .km-kira{font-weight:400;color:var(--muted,#555);font-size:13px;text-align:right}" +
      "#komen button{margin-top:14px;padding:10px 18px;border:0;border-radius:999px;background:var(--navy,#335);color:var(--card,#fff);font:inherit;font-weight:700;cursor:pointer}" +
      "#komen button[disabled]{opacity:.6;cursor:wait}" +
      "#komen .km-status{margin:10px 0 0;font-size:15px;font-weight:600}" +
      "#komen .km-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}";
    document.head.appendChild(css);

    var box = el("div", { "class": "km-box" });
    box.appendChild(el("h2", { id: "komen-tajuk" }, murid ? "Ada masalah? Beritahu kami" : "Komen atau lapor masalah"));
    sek.setAttribute("aria-labelledby", "komen-tajuk");
    box.appendChild(el("p", { "class": "km-p" }, murid
      ? "Pautan tidak boleh dibuka, jawapan nampak salah atau paparan rosak? Tulis di sini. Komen anda hanya dibaca oleh JURULETIH dan tidak dipaparkan kepada orang lain."
      : "Laporkan pautan rosak, kesilapan kandungan atau skema, atau cadangan penambahbaikan. Komen hanya dibaca oleh JURULETIH dan tidak dipaparkan secara awam."));
    box.appendChild(el("p", { "class": "km-amaran" }, murid
      ? "Jangan tulis nama penuh, No. KP, nombor telefon, nama sekolah atau markah anda."
      : "Jangan masukkan nama, No. KP atau markah murid. Guna kod atau data tanpa nama."));

    var f = el("form", { novalidate: "" });
    var g = el("div", { "class": "km-g" });
    g.appendChild(pilihan("peranan", "Saya seorang", murid
      ? ["Murid", "Ibu bapa / penjaga", "Guru", "Lain-lain"]
      : ["Guru", "Murid", "Ibu bapa / penjaga", "Lain-lain"]));
    g.appendChild(pilihan("jenis", "Jenis komen", [
      "Pautan tidak boleh dibuka", "Jawapan atau kandungan salah", "Paparan rosak di telefon/komputer",
      "Cadangan bahan baharu", "Pertanyaan", "Lain-lain"]));
    var lH = el("label", { "class": "km-f km-penuh" });
    lH.appendChild(el("span", {}, "Bahan atau halaman berkaitan (jika ada)"));
    lH.appendChild(el("input", { name: "halaman", type: "text", maxlength: "200", placeholder: "Contoh: Bank latihan T2 Bab 3, soalan 5" }));
    g.appendChild(lH);
    var lM = el("label", { "class": "km-f km-penuh" });
    lM.appendChild(el("span", {}, "Komen anda"));
    var ta = el("textarea", { name: "mesej", required: "", maxlength: String(HAD_AKSARA),
      placeholder: "Terangkan apa yang berlaku dan apa yang anda jangka." });
    lM.appendChild(ta);
    var kira = el("span", { "class": "km-kira", "aria-live": "polite" }, "0/" + HAD_AKSARA);
    lM.appendChild(kira);
    g.appendChild(lM);
    f.appendChild(g);
    var hp = el("label", { "class": "km-hp", "aria-hidden": "true" });
    hp.appendChild(el("span", {}, "Jangan isi"));
    hp.appendChild(el("input", { name: "laman_web", type: "text", tabindex: "-1", autocomplete: "off" }));
    f.appendChild(hp);
    var btn = el("button", { type: "submit" }, "Hantar komen");
    f.appendChild(btn);
    var st = el("p", { "class": "km-status", role: "status", "aria-live": "polite" });
    f.appendChild(st);
    box.appendChild(f);
    sek.appendChild(box);

    ta.addEventListener("input", function () { kira.textContent = ta.value.length + "/" + HAD_AKSARA; });

    var dibuka = Date.now();
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var d = {
        laman: laman,
        peranan: f.peranan.value,
        jenis: f.jenis.value,
        halaman: f.halaman.value.trim().slice(0, 200),
        mesej: ta.value.trim().slice(0, HAD_AKSARA),
        url: location.origin + location.pathname,
        hp: f.laman_web.value
      };
      if (!d.peranan || !d.jenis) { st.textContent = "Sila pilih peranan dan jenis komen."; return; }
      if (d.mesej.length < 10) { st.textContent = "Komen terlalu pendek. Tulis sekurang-kurangnya 10 aksara."; ta.focus(); return; }
      if (/\b\d{6}-?\d{2}-?\d{4}\b/.test(d.mesej + " " + d.halaman)) {
        st.textContent = "Komen nampak mengandungi No. KP. Sila padam dahulu."; ta.focus(); return;
      }
      if (d.hp || Date.now() - dibuka < 3000) { st.textContent = "Terima kasih. Komen anda telah dihantar."; f.reset(); return; }
      if (!URL_KOMEN) { st.textContent = "Mod uji: borang berfungsi tetapi tiada komen dihantar."; return; }
      if (sessionStorage.getItem("km-akhir") && Date.now() - +sessionStorage.getItem("km-akhir") < 30000) {
        st.textContent = "Sila tunggu 30 saat sebelum menghantar komen seterusnya."; return;
      }
      btn.disabled = true; st.textContent = "Menghantar…";
      fetch(URL_KOMEN, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.ok) throw new Error((j && j.ralat) || "gagal");
          sessionStorage.setItem("km-akhir", String(Date.now()));
          f.reset(); kira.textContent = "0/" + HAD_AKSARA;
          st.textContent = "Terima kasih. Komen anda telah dihantar dan akan disemak.";
        })
        .catch(function (e) {
          st.textContent = e && e.message === "sibuk"
            ? "Terlalu banyak komen diterima sekarang. Cuba lagi sebentar nanti."
            : "Gagal menghantar. Semak sambungan Internet dan cuba lagi.";
        })
        .then(function () { btn.disabled = false; });
    });
  }

  function mula() { var s = document.getElementById("komen"); if (s) bina(s); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mula); else mula();
})();
