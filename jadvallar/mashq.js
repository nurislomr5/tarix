const JadvalMashq = (() => {
  "use strict";

  const turlar = Object.freeze({
    katak: "Bo‘sh kataklarni to‘ldir!",
    qator: "Qatorni yig‘!",
    guruh: "Guruhlarga ajrat!"
  });
  const korsatma = {
    katak: "Chipni tanlab, mos katakni bosing. Katakni qayta bosib, chipni olib tashlashingiz mumkin.",
    qator: "Berilgan obyektga mos javobni har bir ustundan tanlang.",
    guruh: "Faktni tanlab, u tegishli bo‘lgan davrni bosing. Joylangan faktni bosib, uni qaytarishingiz mumkin."
  };

  function aralashtir(qiymatlar, tasodif) {
    const nusxa = [...qiymatlar];
    for (let i = nusxa.length - 1; i > 0; i--) {
      const b = Math.floor(tasodif() * (i + 1));
      [nusxa[i], nusxa[b]] = [nusxa[b], nusxa[i]];
    }
    return nusxa;
  }

  function yarat(tur, jadval, jadvallar, tasodif = Math.random) {
    const tanla = (qiymatlar) => aralashtir(qiymatlar, tasodif);
    if (tur === "katak") {
      const qatorlar = tanla(jadval.qatorlar).slice(0, 5);
      const indekslar = qatorlar[0].kataklar.map((_, i) => i);
      const asosiy = qatorlar.map((q, i) => ({ q: i, u: tanla(indekslar)[0] }));
      const qolgan = qatorlar.flatMap((q, i) => indekslar.filter((u) => u !== asosiy[i].u).map((u) => ({ q: i, u })));
      const joylar = [...asosiy, ...tanla(qolgan).slice(0, 4)].map(({ q, u }) => ({
        id: `${q}-${u}`, q, u, javob: qatorlar[q].kataklar[u]
      }));
      const bank = tanla([...new Set(joylar.map((j) => j.javob))]);
      return { qatorlar, joylar, bank };
    }
    if (tur === "qator") {
      const qator = tanla(jadval.qatorlar)[0];
      const joylar = qator.kataklar.map((javob, u) => {
        const boshqa = [...new Set(jadval.qatorlar.map((q) => q.kataklar[u]))].filter((v) => v !== javob);
        return { id: String(u), javob, nomi: jadval.ustunlar[u + 1], bank: tanla([javob, ...tanla(boshqa).slice(0, 3)]) };
      });
      return { qator, joylar };
    }
    if (tur === "guruh") {
      const yig = (qatorlar) => {
        const kalit = (q) => q.nomi + "\n" + q.kataklar[0];
        const belgilar = new Map();
        for (const q of qatorlar) {
          const id = kalit(q);
          belgilar.set(id, !belgilar.has(id) || belgilar.get(id) === q.davr ? q.davr : null);
        }
        const royxat = new Map();
        for (const q of qatorlar) {
          if (belgilar.get(kalit(q)) !== q.davr) continue;
          if (!royxat.has(q.davr)) royxat.set(q.davr, new Map());
          royxat.get(q.davr).set(kalit(q), q);
        }
        return [...royxat].filter(([, faktlar]) => faktlar.size >= 4);
      };
      let guruhlar = yig(jadval.qatorlar);
      const umumiy = guruhlar.length < 2 || (guruhlar.length === 2 && guruhlar.some(([, faktlar]) => faktlar.size < 5));
      if (umumiy) guruhlar = yig(jadvallar.flatMap((j) => j.qatorlar));
      const tanlov = tanla(guruhlar).slice(0, 3);
      const joylar = tanla(tanlov.flatMap(([davr, faktlar], i) => {
        const son = Math.floor(10 / tanlov.length) + (i < 10 % tanlov.length ? 1 : 0);
        return tanla([...faktlar.values()]).slice(0, son).map((qator) => ({ id: qator.id, javob: davr, qator }));
      }));
      return { joylar, guruhlar: tanlov.map(([davr]) => davr), umumiy };
    }
    throw new Error("Mashq turi topilmadi");
  }

  function bahola(mashq, javoblar) {
    return {
      togri: mashq.joylar.filter((j) => javoblar.get(j.id) === j.javob).length,
      jami: mashq.joylar.length
    };
  }

  function natijaniOqi(saqlov, id) {
    try {
      const natija = JSON.parse(saqlov.getItem("jadvallar:natija:" + id));
      const son = (r) => r && Number.isInteger(r.togri) && Number.isInteger(r.jami) && r.togri >= 0 && r.togri <= r.jami;
      return Object.fromEntries(Object.keys(turlar).map((tur) => [tur, natija?.[tur]]).filter(([, r]) =>
        son(r?.oxirgi) && son(r.engYuqori) && Number.isInteger(r.urinishlar) && r.urinishlar > 0
      ));
    } catch {
      return {};
    }
  }

  function saqla(saqlov, id, tur, natija) {
    const eski = natijaniOqi(saqlov, id);
    const avval = eski[tur];
    const yuqori = (avval?.engYuqori?.togri ?? 0) > natija.togri ? avval.engYuqori : natija;
    eski[tur] = { oxirgi: natija, engYuqori: yuqori, urinishlar: (avval?.urinishlar ?? 0) + 1 };
    saqlov.setItem("jadvallar:natija:" + id, JSON.stringify(eski));
    return eski[tur];
  }

  function boshla(panel, tur, jadval, jadvallar, { davrlar, manba, xavfsiz }) {
    let saqlov;
    try { saqlov = window.localStorage; } catch { /* Saqlashga ruxsat berilmasa mashq davom etadi. */ }
    let mashq;
    const javoblar = new Map();
    let faol = null;
    let natija = null;
    let saqlanmadi = false;
    let tarix = natijaniOqi(saqlov, jadval.id)[tur];

    function yangila() {
      mashq = yarat(tur, jadval, jadvallar);
      javoblar.clear();
      faol = null;
      natija = null;
      saqlanmadi = false;
    }

    const sanash = (son) => `${son.togri}/${son.jami}`;
    const rang = (id) => natija ? (javoblar.get(id) === mashq.joylar.find((j) => j.id === id).javob ? " togri" : " xato") : "";
    const izoh = (joy, togriJavob) => {
      if (!natija) return "";
      return `<span class="mashq-izoh${rang(joy.id)}">${javoblar.get(joy.id) === joy.javob ? "To‘g‘ri" : "To‘g‘ri javob · " + xavfsiz(togriJavob)}</span>`;
    };

    function kataklar() {
      const qiymatlar = [...javoblar.values()];
      const joylar = new Map(mashq.joylar.map((j) => [j.id, j]));
      const chiplar = mashq.bank.map((javob, i) => {
        const qoldi = mashq.joylar.filter((j) => j.javob === javob).length - qiymatlar.filter((v) => v === javob).length;
        return `<button type="button" class="tugma" data-chip="${i}" aria-pressed="${faol === i}"
          ${natija || !qoldi ? "disabled" : 'draggable="true"'}>${xavfsiz(javob)}${qoldi > 1 ? " ×" + qoldi : ""}</button>`;
      }).join("");
      const ustunlar = natija ? [...jadval.ustunlar, "Manbalar"] : jadval.ustunlar;
      return `<div class="jadval-oyna" tabindex="0" role="region" aria-label="Mashq jadvali">
        <table><thead><tr>${ustunlar.map((u) => `<th scope="col">${xavfsiz(u)}</th>`).join("")}</tr></thead><tbody>
        ${mashq.qatorlar.map((q, i) => `<tr><th scope="row">${xavfsiz(q.nomi)}</th>${q.kataklar.map((v, u) => {
          const id = `${i}-${u}`;
          const joy = joylar.get(id);
          if (!joy) return `<td>${xavfsiz(v)}</td>`;
          const matn = xavfsiz(javoblar.get(id) ?? "[ ? ]");
          return `<td class="${rang(id)}"><span class="mashq-katak">
            <button type="button" class="tugma katak-tugma" data-katak="${id}" ${natija ? "disabled" : ""}
              aria-label="${xavfsiz(q.nomi)}, ${xavfsiz(jadval.ustunlar[u + 1])} · ${matn}">${matn}</button>
            ${izoh(joy, joy.javob)}</span></td>`;
        }).join("")}${natija ? `<td>${manba(q)}</td>` : ""}</tr>`).join("")}</tbody></table></div>
        ${natija ? "" : `<div class="mashq-chiplar" aria-label="Javob chiplari">${chiplar}</div>`}`;
    }

    function qator() {
      return `<p><strong>${xavfsiz(jadval.ustunlar[0])} · ${xavfsiz(mashq.qator.nomi)}</strong></p>
        <div class="mashq-tanlovlar">${mashq.joylar.map((j) => `<label class="mashq-tanlov${rang(j.id)}">${xavfsiz(j.nomi)}
          <select data-variant="${j.id}" ${natija ? "disabled" : ""}><option value="">Javobni tanlang</option>
            ${j.bank.map((v, i) => `<option value="${i}"${javoblar.get(j.id) === v ? " selected" : ""}>${xavfsiz(v)}</option>`).join("")}
          </select>${izoh(j, j.javob)}</label>`).join("")}</div>${natija ? manba(mashq.qator) : ""}`;
    }

    function guruh() {
      const fakt = (j) => `${xavfsiz(j.qator.nomi)} <small>${xavfsiz(j.qator.kataklar[0])}</small>`;
      return `${mashq.umumiy ? "<p>Bu mashqda bir nechta jadvaldan faktlar olingan.</p>" : ""}
        <div class="mashq-guruhlar" aria-label="Davrlar">
          ${mashq.guruhlar.map((d) => {
            const faktlar = mashq.joylar.filter((j) => javoblar.get(j.id) === d);
            return `<div class="fakt">
              <button type="button" class="tugma" data-guruh="${d}" aria-disabled="${faol === null}" ${natija ? "disabled" : ""}>${davrlar[d]} <small>${faktlar.length} ta</small></button>
              <div class="guruh-faktlar">${faktlar.map((j) => natija ? `<div class="fakt${rang(j.id)}">${fakt(j)}${izoh(j, davrlar[j.javob])}${manba(j.qator)}</div>` :
                `<button type="button" class="tugma" data-qaytar="${j.id}" title="Faktni qaytarish">${xavfsiz(j.qator.nomi)} <span aria-hidden="true">×</span></button>`).join("")}</div></div>`;
          }).join("")}
        </div>
        ${natija ? "" : `<div class="mashq-faktlar" aria-label="Taqsimlanadigan faktlar">
          ${mashq.joylar.filter((j) => !javoblar.has(j.id)).map((j) =>
            `<button type="button" class="tugma fakt" data-fakt="${j.id}" aria-pressed="${faol === j.id}">${fakt(j)}</button>`).join("")}</div>`}`;
    }

    const korinish = { katak: kataklar, qator, guruh };
    function xolat() {
      panel.querySelector("[data-xolat]").textContent = natija ? `Natija · ${sanash(natija)}${saqlanmadi ? " · Natijani bu brauzerda saqlash imkoni bo‘lmadi." : ""}`
        : `${javoblar.size} / ${mashq.joylar.length} javob berildi`;
      const tekshir = panel.querySelector('[data-amal="tekshir"]');
      if (tekshir) tekshir.disabled = javoblar.size !== mashq.joylar.length;
    }

    function chiz(fokus) {
      const scroll = panel.querySelector(".jadval-oyna");
      const yuqori = scroll?.scrollTop ?? 0;
      const chap = scroll?.scrollLeft ?? 0;
      panel.innerHTML = `<h2>${turlar[tur]}</h2><p>${korsatma[tur]}</p>${korinish[tur]()}
        <p class="mashq-xolat" data-xolat role="status" tabindex="-1"></p>
        ${tarix ? `<p class="mashq-xolat">Oxirgi · ${sanash(tarix.oxirgi)} &nbsp; Eng yaxshi · ${sanash(tarix.engYuqori)} &nbsp; Urinishlar · ${tarix.urinishlar}</p>` : ""}
        <div class="asboblar">
          ${natija ? "" : '<button type="button" class="tugma asosiy" data-amal="tekshir">Javoblarni tekshirish</button>'}
          <button type="button" class="tugma${natija ? " asosiy" : ""}" data-amal="yangi">Yangi mashq</button>
        </div>`;
      const yangi = panel.querySelector(".jadval-oyna");
      if (yangi) { yangi.scrollTop = yuqori; yangi.scrollLeft = chap; }
      xolat();
      panel.querySelector(fokus ?? "[data-xolat]")?.focus({ preventScroll: true });
    }

    function joyla(id, i) {
      if (i === null) javoblar.delete(id);
      else javoblar.set(id, mashq.bank[i]);
      faol = null;
      chiz(`[data-katak="${id}"]`);
    }

    panel.addEventListener("click", (e) => {
      const tugma = e.target.closest("button");
      if (!tugma) return;
      const { amal, chip, katak, fakt, guruh, qaytar } = tugma.dataset;
      if (amal === "yangi") {
        yangila();
        chiz("[data-xolat]");
      } else if (amal === "tekshir" && !natija && javoblar.size === mashq.joylar.length) {
        natija = bahola(mashq, javoblar);
        try { tarix = saqla(saqlov, jadval.id, tur, natija); } catch { saqlanmadi = true; }
        chiz("[data-xolat]");
      } else if (chip !== undefined) {
        faol = faol === Number(chip) ? null : Number(chip);
        chiz(`[data-chip="${chip}"]`);
      } else if (katak !== undefined) joyla(katak, faol);
      else if (fakt) {
        faol = faol === fakt ? null : fakt;
        chiz(`[data-fakt="${fakt}"]`);
      } else if (guruh && faol !== null) {
        javoblar.set(faol, guruh);
        faol = null;
        chiz(`[data-guruh="${guruh}"]`);
      } else if (qaytar) {
        javoblar.delete(qaytar);
        chiz(`[data-fakt="${qaytar}"]`);
      }
    });

    panel.addEventListener("change", (e) => {
      const id = e.target.dataset.variant;
      if (id === undefined || natija) return;
      if (e.target.value === "") javoblar.delete(id);
      else javoblar.set(id, mashq.joylar[Number(id)].bank[Number(e.target.value)]);
      xolat();
    });
    let sudralgan = null;
    panel.addEventListener("dragstart", (e) => {
      const chip = e.target.closest("[data-chip]");
      if (!chip || natija) return;
      sudralgan = Number(chip.dataset.chip);
      e.dataTransfer.setData("text/plain", mashq.bank[sudralgan]);
    });
    panel.addEventListener("dragend", () => { sudralgan = null; });
    panel.addEventListener("dragover", (e) => {
      if (sudralgan !== null && e.target.closest("[data-katak]")) e.preventDefault();
    });
    panel.addEventListener("drop", (e) => {
      const katak = e.target.closest("[data-katak]");
      if (sudralgan === null || !katak || natija) return;
      e.preventDefault();
      const i = sudralgan;
      sudralgan = null;
      joyla(katak.dataset.katak, i);
    });

    yangila();
    chiz();
  }

  return { turlar, yarat, bahola, saqla, natijaniOqi, boshla };
})();
