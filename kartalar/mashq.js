"use strict";

(() => {
  const BAHOLAR = { bilmadim: "Bilmadim", qiyin: "Qiyin", yaxshi: "Yaxshi", oson: "Oson" };
  const SOROQLAR = {
    shaxs: "Bu qaysi tarixiy shaxs?",
    sana: "Bu qachon yuz bergan? (Sana / davr)",
    atama: "Bu qaysi tarixiy atama / tushuncha?",
    asar: "Bu qaysi tarixiy asar?",
    obida: "Bu qaysi me’moriy obida / yodgorlik?",
  };
  const EKSPERT = [
    { baho: "bilmadim", nom: "Bilmadim", izoh: "xato / eslolmadim", kalitlar: ["1", "ArrowLeft"] },
    { baho: "qiyin", nom: "Qiyin", izoh: "qiynalib to‘g‘ri topdim", kalitlar: ["2"] },
    { baho: "yaxshi", nom: "Yaxshi", izoh: "o‘ylab to‘g‘ri topdim", kalitlar: ["3", "ArrowRight"] },
    { baho: "oson", nom: "Oson", izoh: "darhol aniq bildim", kalitlar: ["4"] },
  ];
  const ODDIY = [
    { baho: "bilmadim", nom: "Bilmadim", izoh: "eslolmadim / xato", kalitlar: ["1", "ArrowLeft"] },
    { baho: "yaxshi", nom: "Bildim", izoh: "to‘g‘ri esladim", kalitlar: ["2", "3", "ArrowRight"] },
  ];

  function aralashtir(royxat) {
    const nusxa = [...royxat];
    for (let i = nusxa.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nusxa[i], nusxa[j]] = [nusxa[j], nusxa[i]];
    }
    return nusxa;
  }

  const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

  window.KartaMashqi = ({
    ilova, nom, orqaga, tanlangan, kartalar, mavzuKartalari, sinfKartalari, sozlama, sozlamaniSaqlash,
    holatlar, imtihonOl, bahoniSaqlash, xabar, matn, tugma, turBelgisi, dsrBelgi,
  }) => {
    const fsrs = window.FSRS;
    let navbat = [...kartalar];
    let joriy = null, ochiq = false, oxirgi = null, soat, sinov = null, yopildi = false;
    const yonalishlar = new Map();
    const jami = kartalar.length;
    const manzil = location.hash;
    const boshlandi = Date.now();
    const faol = () => !yopildi && location.hash === manzil;
    const bahoTugmalari = () => sozlama.bahoTugmalari === "4" ? EKSPERT : ODDIY;
    const fsrsSozlama = (id, hozir) => ({ id, imtihon: imtihonOl(hozir), maqsad: sozlama.maqsad });

    function kutishVaqti(k) {
      const h = holatlar.get(k.id);
      return h?.bosqich === 1 ? h.due : 0;
    }

    function keyingisi(hozir) {
      return navbat.find((k) => {
        const due = kutishVaqti(k);
        // Kunlik navbatda faqat shu seansda xato qilingan kartalar navbatdan oldin qaytadi.
        return due > 0 && due <= hozir && (!tanlangan || holatlar.get(k.id).oxirgi >= boshlandi);
      })
        ?? navbat.find((k) => kutishVaqti(k) <= hozir)
        ?? null;
    }

    function tomonlar(k) {
      if (sozlama.yonalish === "aralash" && !yonalishlar.has(k.id)) {
        yonalishlar.set(k.id, Math.random() < 0.5);
      }
      const teskari = sozlama.yonalish === "orqa" || (sozlama.yonalish === "aralash" && yonalishlar.get(k.id));
      return {
        teskari,
        savol: teskari ? k.orqa : k.old,
        javob: teskari ? k.old : k.orqa,
        soroq: teskari ? SOROQLAR[k.tur] : "Ta’rifi va tarixiy ahamiyatini eslang",
      };
    }

    function mashqBoshi() {
      const yakunlangan = jami - navbat.length;
      const tanlov = (nom, aria, variantlar) => `<div class="mashq-tanlov" role="group" aria-label="${aria}">
        ${variantlar.map(([k, v]) => `<button type="button" data-sozlama="${nom}" data-qiymat="${k}" aria-pressed="${sozlama[nom] === k}">${v}</button>`).join("")}
      </div>`;
      return `<header class="sahifa-bosh mashq-bosh">
        <div class="bolim-bosh"><a class="matn-havola" href="${matn(orqaga)}">Mashqdan chiqish</a>${jami ? `<span class="mayda">${yakunlangan} / ${jami} yakunlandi</span>` : ""}</div>
        <h1>${matn(nom)}</h1>
        ${jami ? `<progress class="mashq-progress" aria-label="Mashq jarayoni" max="${jami}" value="${yakunlangan}"></progress>` : ""}
        ${jami ? `<div class="mashq-sozlamalar">
          ${tanlov("mashqUsuli", "Mashq usuli", [["karta", "🗂️ 3D Kartochka"], ["test", "⚡ Variantli Test (Avto-baho)"]])}
          ${tanlov("yonalish", "Kartochka yo‘nalishi", [["orqa", "Savol → Javob"], ["old", "Atama → Ta’rif"], ["aralash", "Aralash"]])}
          ${sozlama.mashqUsuli === "karta" || (sinov?.variantsiz && !sinov.natija) ? tanlov("bahoTugmalari", "Baholash rejimi", [["2", "2 tugma"], ["4", "4 tugma (Ekspert)"]]) : ""}
        </div>` : ""}
      </header>${oxirgi?.ozgarish ? `<p class="mashq-ozgarish">${matn(oxirgi.ozgarish)}</p>` : ""}`;
    }

    function bekorTugma(qisqa = false) {
      return `<button type="button" class="tugma bekor-tugma" data-bekor aria-keyshortcuts="Z"${oxirgi ? "" : " disabled"}>${qisqa ? "Bekor qilish" : "Oxirgi bahoni bekor qilish"} <kbd>Z</kbd></button>`;
    }

    function kartaMeta(k) {
      return `<div class="mashq-meta">${turBelgisi(k.tur)}<span>${k.mavzu.sinf}-sinf · ${k.b}-bet</span>${dsrBelgi(k.id, Date.now())}</div>`;
    }

    function kartaniChiz() {
      const k = joriy;
      const { savol, javob, soroq } = tomonlar(k);
      const ekspert = sozlama.bahoTugmalari === "4";
      const front = `<span class="karta-yuzi old-yuz"${ochiq ? ' aria-hidden="true"' : ""}><span class="yuz-yorliq mashq-soroq">${matn(soroq)}</span><strong>${matn(savol)}</strong><span class="yuz-hint">Javobni ochish uchun bosing</span></span>`;
      const back = `<span class="karta-yuzi orqa-yuz"${ochiq ? "" : ' aria-hidden="true"'}><span class="yuz-yorliq">Javob</span><strong>${matn(javob)}</strong>${k.i ? `<span class="yuz-izoh">${matn(k.i)}</span>` : ""}${k.y ? `<span class="yuz-izoh">Yangilangan manba · ${matn(k.y)}</span>` : ""}</span>`;
      ilova.innerHTML = `${mashqBoshi()}
        ${kartaMeta(k)}
        ${sinov?.variantsiz ? '<p class="mashq-eslatma">Bu turdagi javoblardan to‘rtta farqli variant tuzib bo‘lmadi. Kartochkani aylantirib baholang.</p>' : ""}
        <button type="button" class="aylanma-karta${ochiq ? " aylangan" : ""}" aria-describedby="mashq-yoriq" aria-keyshortcuts="Space">
          <span class="aylanma-ich">${front}${back}</span>
        </button>
        <div class="baho-joyi" data-ochiq="${ochiq}">
          <div class="baho-tugmalari" data-rejim="${sozlama.bahoTugmalari}" role="group" aria-label="Javobni baholash">
            ${bahoTugmalari().map(({ baho, nom, izoh, kalitlar }) => `<button type="button" class="baho-tugma" data-baho="${baho}" aria-keyshortcuts="${kalitlar.join(" ")}"${ochiq ? "" : " disabled"}><span class="oraliq-matn"></span><strong>${nom}</strong><span class="baho-izoh">${izoh}</span><kbd>${kalitlar.filter((k) => k.length === 1).join("/")}</kbd></button>`).join("")}
          </div>
        </div>
        <div class="mashq-oyoq">${bekorTugma()}<p class="mashq-yoriq" id="mashq-yoriq"><kbd>Space</kbd> bilan aylantiring.
          ${ekspert ? 'Javob ochilgach, <kbd>1</kbd>–<kbd>4</kbd> bilan baholang.' : '<kbd>1</kbd> — Bilmadim, <kbd>2</kbd> yoki <kbd>3</kbd> — Bildim.'}
          Chapga surish yoki <kbd>←</kbd> — Bilmadim, o‘ngga surish yoki <kbd>→</kbd> — ${ekspert ? "Yaxshi" : "Bildim"}.</p></div>`;

      const karta = ilova.querySelector(".aylanma-karta");
      const tugmalar = [...ilova.querySelectorAll("[data-baho]")];
      let surish = null, sudraldi = false;

      function baholarniChiz() {
        const hozir = Date.now();
        const rejalar = ochiq ? fsrs.rejalar(holatlar.get(k.id), hozir, fsrsSozlama(k.id, hozir)) : null;
        for (const tugma of tugmalar) {
          tugma.disabled = !ochiq;
          tugma.querySelector(".oraliq-matn").textContent = ochiq ? fsrs.muddatMatn(rejalar[tugma.dataset.baho]) : "";
        }
      }

      function aylantir() {
        ochiq = !ochiq;
        karta.classList.toggle("aylangan", ochiq);
        karta.querySelector(".old-yuz").setAttribute("aria-hidden", String(ochiq));
        karta.querySelector(".orqa-yuz").setAttribute("aria-hidden", String(!ochiq));
        ilova.querySelector(".baho-joyi").dataset.ochiq = ochiq;
        baholarniChiz();
        xabar(ochiq ? `Javob. ${javob}${k.i ? ` ${k.i}` : ""}` : `${soroq} ${savol}`);
      }

      karta.addEventListener("click", (e) => {
        if (!sudraldi || e.detail === 0) aylantir();
        sudraldi = false;
      });
      karta.addEventListener("pointerdown", (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        surish = { id: e.pointerId, x: e.clientX, y: e.clientY };
        sudraldi = false;
        karta.setPointerCapture(e.pointerId);
      });
      karta.addEventListener("pointermove", (e) => {
        if (surish?.id !== e.pointerId) return;
        const dx = e.clientX - surish.x;
        const dy = e.clientY - surish.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) >= 10) sudraldi = true;
        if (sudraldi && Math.abs(dx) > Math.abs(dy)) {
          karta.classList.add("surilmoqda");
          karta.style.setProperty("--surish", `${Math.max(-126, Math.min(126, dx))}px`);
          karta.style.setProperty("--burilish", `${Math.max(-9, Math.min(9, dx / 12))}deg`);
        }
      });
      function surishniTugat() {
        surish = null;
        karta.classList.remove("surilmoqda");
        karta.style.removeProperty("--surish");
        karta.style.removeProperty("--burilish");
      }
      karta.addEventListener("pointercancel", surishniTugat);
      karta.addEventListener("lostpointercapture", surishniTugat);
      karta.addEventListener("pointerup", (e) => {
        if (surish?.id !== e.pointerId) return;
        const dx = e.clientX - surish.x;
        const dy = e.clientY - surish.y;
        surishniTugat();
        if (Math.abs(dx) < 56 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;
        sudraldi = true;
        if (ochiq) bahola(dx < 0 ? "bilmadim" : "yaxshi");
        else aylantir();
      });
      for (const t of tugmalar) t.addEventListener("click", () => bahola(t.dataset.baho));
      baholarniChiz();
    }

    function sinovniTayyorla(k, avvalgi) {
      const { savol, javob, soroq, teskari } = tomonlar(k);
      const savolKaliti = (karta) => norm(teskari ? karta.orqa : karta.tur === "sana" ? karta.old.split("(")[0] : karta.old);
      const joriyKalit = savolKaliti(k);
      const variantlar = [{ matn: javob, karta: k }];
      const javoblar = new Set([norm(javob)]);
      const holat = { variantlar: null, savol, javob, soroq, teskari, natija: avvalgi?.natija };

      function variantQosh(manba) {
        for (const boshqa of aralashtir(manba)) {
          if (variantlar.length === 4) break;
          if (boshqa.tur !== k.tur || boshqa.id === k.id || savolKaliti(boshqa) === joriyKalit) continue;
          const javobMatni = teskari ? boshqa.old : boshqa.orqa;
          const kalit = norm(javobMatni);
          if (!kalit || javoblar.has(kalit)) continue;
          javoblar.add(kalit);
          variantlar.push({ matn: javobMatni, karta: boshqa });
        }
      }

      function yakunla() {
        if (variantlar.length === 4) {
          holat.variantlar = aralashtir(variantlar);
          holat.togri = holat.variantlar.findIndex((v) => v.karta.id === k.id);
        } else holat.variantsiz = true;
      }

      if (avvalgi?.variantlar) variantQosh(avvalgi.variantlar.map((v) => v.karta));
      if (variantlar.length < 4) variantQosh(mavzuKartalari.filter((v) => v.mavzu.kalit === k.mavzu.kalit));
      if (variantlar.length < 4) variantQosh(kartalar);
      if (variantlar.length === 4) yakunla();
      else {
        sinfKartalari(k.mavzu.sinf, k.tur).then((manba) => {
          if (!faol() || joriy !== k || sinov !== holat) return;
          variantQosh(manba);
          yakunla();
          chiz(true);
        });
      }
      return holat;
    }

    function testniChiz() {
      const k = joriy;
      const { variantlar, savol, javob, soroq, togri, natija, variantsiz } = sinov;
      if (!variantlar && !variantsiz) {
        ilova.innerHTML = `${mashqBoshi()}${kartaMeta(k)}<p class="panel" role="status">Javob variantlari yuklanmoqda…</p>`;
        return;
      }
      ilova.innerHTML = `${mashqBoshi()}
        ${kartaMeta(k)}
        <section class="panel test-panel" aria-labelledby="test-savol">
          <div class="test-savol-boshi">
            <p id="test-soroq" class="mashq-soroq">${matn(soroq)}</p>
            <h2 id="test-savol" tabindex="-1" aria-describedby="test-soroq">${matn(savol)}</h2>
          </div>
          ${variantsiz ? `<p><strong>Javob:</strong> ${matn(javob)}</p>` : `<div class="test-variantlari" role="group" aria-label="Javob variantlari">${variantlar.map((v, i) => {
            const belgi = !natija ? "" : i === togri ? "togri" : v.karta.id === natija.tanlanganId ? "xato" : "";
            const izoh = belgi === "togri" ? "To‘g‘ri javob" : belgi === "xato" ? "Xato javob" : "";
            return `<button type="button" class="test-variant" data-variant="${i}"${belgi ? ` data-natija="${belgi}"` : ""} aria-keyshortcuts="${i + 1}"${natija ? " disabled" : ""}>
              <kbd>${i + 1}</kbd><span>${matn(v.matn)}</span>${izoh ? `<small>${izoh}</small>` : ""}
            </button>`;
          }).join("")}</div>`}
          ${natija ? `<div class="test-izoh">
            <p class="test-baho"><strong>${natija.soniya.toFixed(1)} s → ${BAHOLAR[natija.baho]}</strong> · Keyingi takror ${natija.baho === "bilmadim" ? "1 daqiqa" : fsrs.muddatMatn(natija.holat)}</p>
            <p class="dsr-ozgarish">${matn(natija.ozgarish)}</p>
            ${k.i ? `<p>${matn(k.i)}</p>` : ""}
            ${k.y ? `<p class="mayda">Yangilangan manba · ${matn(k.y)}</p>` : ""}
            <div class="amallar">
              <button type="button" class="tugma asosiy" data-keyingi aria-keyshortcuts="Space Enter">Keyingi <kbd>Space</kbd> <kbd>Enter</kbd></button>
              ${bekorTugma(true)}
            </div>
          </div>` : '<p class="test-yoriq mayda">Variantni bosing yoki <kbd>1</kbd>–<kbd>4</kbd> ni ishlating. Baho javobning to‘g‘riligi va o‘ylash vaqtiga bog‘liq.</p>'}
        </section>
        ${!natija && oxirgi ? `<div class="mashq-oyoq">${bekorTugma()}</div>` : ""}`;
      for (const t of ilova.querySelectorAll("[data-variant]")) {
        t.addEventListener("click", () => variantTanla(Number(t.dataset.variant)));
      }
      ilova.querySelector("[data-keyingi]")?.addEventListener("click", keyingiKartaga);
      sinov.boshVaqt ??= performance.now();
    }

    function kutishYokiNatija(hozir) {
      if (navbat.length) {
        const due = navbat.reduce((t, k) => Math.min(t, kutishVaqti(k)), Infinity);
        ilova.innerHTML = `${mashqBoshi()}<section class="panel mashq-natija"><h2>Kartochka yana chiqadi</h2><p>«Bilmadim» deb belgilangan kartochka qaytishini kuting.</p><p class="kutish" role="timer" aria-label="Qolgan vaqt"></p>${bekorTugma()}</section>`;
        const timer = ilova.querySelector(".kutish");
        const yangila = (t) => { timer.textContent = `${Math.max(0, Math.ceil((due - t) / 1000))} soniya`; };
        yangila(hozir);
        soat = setInterval(() => {
          const t = Date.now();
          if (t >= due) {
            if (!faol()) return;
            xabar("Qayta o‘rganish kartochkasi tayyor.");
            chiz(true);
          } else yangila(t);
        }, 250);
      } else {
        ilova.innerHTML = `${mashqBoshi()}<section class="panel mashq-natija">
          <h2>${jami ? "Mashq yakunlandi" : "Mashq navbati bo‘sh"}</h2>
          ${jami ? `<p>${jami} ta kartochka baholandi.</p>` : ""}
          <div class="amallar">${tugma(orqaga, "Sahifaga qaytish", true)}${oxirgi ? bekorTugma() : ""}</div>
        </section>`;
      }
    }

    function chiz(fokus = false) {
      clearInterval(soat);
      const hozir = Date.now();
      joriy ??= keyingisi(hozir);
      if (!joriy) kutishYokiNatija(hozir);
      else if (sozlama.mashqUsuli === "karta") kartaniChiz();
      else {
        sinov ??= sinovniTayyorla(joriy);
        if (sinov.variantsiz && !sinov.natija) kartaniChiz();
        else testniChiz();
      }
      ilova.querySelector("[data-bekor]")?.addEventListener("click", bekorQil);
      for (const t of ilova.querySelectorAll("[data-sozlama]")) {
        t.addEventListener("click", () => {
          const { sozlama: kalit, qiymat } = t.dataset;
          if (sozlama[kalit] === qiymat) return;
          sozlamaniSaqlash({ [kalit]: qiymat });
          if (kalit === "mashqUsuli") {
            if (sinov?.natija) joriy = null;
            sinov = null;
            ochiq = false;
          } else if (kalit === "yonalish") {
            yonalishlar.clear();
            ochiq = false;
            // Baholangan test yo‘nalish almashganda ham navbatda ikkinchi marta baholanmaydi.
            sinov = sinov?.natija ? sinovniTayyorla(joriy, sinov) : null;
          }
          chiz(true);
        });
      }
      if (fokus) (ilova.querySelector("[data-keyingi]") ?? ilova.querySelector("#test-savol, .aylanma-karta") ?? ilova).focus({ preventScroll: true });
    }

    function bahoniYoz(baho) {
      const k = joriy;
      const hozir = Date.now();
      const avvalgi = holatlar.get(k.id);
      const holat = fsrs.baholash(avvalgi, baho, hozir, fsrsSozlama(k.id, hozir));
      const qaytar = bahoniSaqlash(k.id, holat, hozir);
      oxirgi = { navbat, k, qaytar, sinov };
      navbat = navbat.filter((b) => b.id !== k.id);
      if (holat.bosqich === 1) navbat.push(k);
      const oldin = fsrs.dsr(avvalgi, hozir);
      const keyin = fsrs.dsr(holat, hozir);
      const ozgarish = `Barqarorlik: ${oldin.s ?? "—"} → ${keyin.s} · Qiyinlik: ${keyin.d}`;
      return { holat, ozgarish };
    }

    function keyingiKartaga() {
      joriy = null;
      ochiq = false;
      sinov = null;
      chiz(true);
    }

    function bahola(baho) {
      if (!joriy || !ochiq || !faol()) return;
      const { holat, ozgarish } = bahoniYoz(baho);
      oxirgi.ozgarish = ozgarish;
      const nomi = bahoTugmalari().find((t) => t.baho === baho).nom;
      xabar(`${nomi}. Keyingi takror ${fsrs.muddatMatn(holat)}. ${ozgarish}.`);
      keyingiKartaga();
    }

    function variantTanla(tanlov) {
      if (!faol() || !sinov?.variantlar?.[tanlov] || sinov.natija) return;
      const soniya = (performance.now() - sinov.boshVaqt) / 1000;
      const togrimi = tanlov === sinov.togri;
      const baho = fsrs.avtoBaho(togrimi, soniya);
      const { holat, ozgarish } = bahoniYoz(baho);
      sinov.natija = { tanlanganId: sinov.variantlar[tanlov].karta.id, soniya, baho, holat, ozgarish };
      xabar(`${togrimi ? "To‘g‘ri." : `Xato. To‘g‘ri javob: ${sinov.variantlar[sinov.togri].matn}.`} ${BAHOLAR[baho]}. Keyingi takror ${fsrs.muddatMatn(holat)}. ${ozgarish}.`);
      chiz(true);
    }

    function bekorQil() {
      if (!oxirgi || !faol()) return;
      oxirgi.qaytar();
      navbat = oxirgi.navbat;
      joriy = oxirgi.k;
      sinov = sozlama.mashqUsuli === "test" && oxirgi.sinov?.variantlar && oxirgi.sinov.teskari === tomonlar(joriy).teskari
        ? { ...oxirgi.sinov, natija: null, boshVaqt: null }
        : null;
      oxirgi = null;
      ochiq = true;
      xabar("Oxirgi baho bekor qilindi.");
      chiz(true);
    }

    function klaviatura(e) {
      if (!faol() || e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.("input, select, textarea, [contenteditable]")) return;
      if (e.key.toLowerCase() === "z" && oxirgi) {
        e.preventDefault();
        bekorQil();
      } else if (sozlama.mashqUsuli === "test" && (sinov?.variantlar || sinov?.natija)) {
        if (sinov.natija && (e.code === "Space" || e.key === "Enter") && !e.target.closest?.("a, button:not([data-keyingi])")) {
          e.preventDefault();
          keyingiKartaga();
        } else if (!sinov.natija && /^[1-4]$/.test(e.key)) {
          e.preventDefault();
          variantTanla(Number(e.key) - 1);
        }
      } else if (joriy && e.code === "Space" && !e.target.closest?.("a, button:not(.aylanma-karta)")) {
        const karta = ilova.querySelector(".aylanma-karta");
        if (!karta) return;
        e.preventDefault();
        karta.click();
      } else if (joriy && ochiq && ilova.querySelector(".aylanma-karta")) {
        const tugma = bahoTugmalari().find((t) => t.kalitlar.includes(e.key));
        if (!tugma) return;
        e.preventDefault();
        bahola(tugma.baho);
      }
    }

    document.addEventListener("keydown", klaviatura);
    chiz();
    return () => { yopildi = true; clearInterval(soat); document.removeEventListener("keydown", klaviatura); };
  };
})();
