"use strict";

(() => {
  const fsrs = window.FSRS;
  const ilova = document.getElementById("ilova");
  const jonli = document.getElementById("jonli-xabar");
  const TUR = { sana: "Sana", atama: "Atama", shaxs: "Shaxs", asar: "Asar", obida: "Obida" };
  const YONALISH = {
    orqa: "Savol → Javob (Ta’rifdan atamaga)",
    old: "Atama → Ta’rif (Atamadan izohga)",
    aralash: "Aralash",
  };
  const MAQSADLAR = [
    [0.85, "85% — Yengil yuklama"],
    [fsrs?.MAQSAD, "90% — Standart (Tavsiya etiladi)"],
    [0.93, "93% — Kuchaytirilgan"],
    [0.95, "95% — Maksimal (Milliy sertifikat / Imtihon oldi)"],
  ];
  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const matn = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
  const norm = (s) => String(s ?? "").toLowerCase().replace(/[‘’ʻʼ'`]/g, "").replace(/[–—−]/g, "-");
  const foiz = (r) => r == null ? "—" : `${Math.round(r * 100)}%`;
  const bogin = (sinf, raqam) => `#/sinf/${sinf}${raqam == null ? "" : `/${raqam}`}`;
  const tugma = (href, nom, asosiy = false) => `<a class="tugma${asosiy ? " asosiy" : ""}" href="${matn(href)}">${matn(nom)}</a>`;
  const sarlavha = (nom, izoh = "", oldingi = "") => `<header class="sahifa-bosh">${oldingi}<h1>${matn(nom)}</h1>${izoh ? `<p>${matn(izoh)}</p>` : ""}</header>`;
  const OYLAR = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
  const qisqaSana = (kalit) => {
    const [, oy, kun] = kalit.split("-");
    return `${Number(kun)}-${OYLAR[Number(oy) - 1]}`;
  };

  if (!fsrs || !window.SINFLAR || !window.KARTALAR || !window.KartaMashqi) {
    ilova.innerHTML = '<p class="xabar">Ilova fayllari yuklanmadi. Sahifani qayta yuklang.</p>';
    return;
  }

  const SPRINT_TANLOV = Math.min(30, fsrs.SPRINT_KARTA);
  const sinflar = new Map(window.SINFLAR.map((s) => [s.sinf, s]));
  const mavzular = new Map();
  for (const { sinf, boblar } of sinflar.values()) {
    for (const bob of boblar) {
      for (const m of bob.mavzular) {
        const kalit = `${sinf}-${m.raqam}`;
        mavzular.set(kalit, { ...m, kalit, sinf, ...window.KARTALAR[kalit] });
      }
    }
  }
  const tayyor = [...mavzular.values()].filter((m) => m.k?.length);
  const ids = tayyor.flatMap((m) => m.k.map(([id]) => id));
  const kesh = new Map();
  const yuklanayotgan = new Map();
  let marshrut = 0, mashqniYop = null;
  let xotiraXatosi = false;

  function xabar(s) { jonli.textContent = s; }

  function xotiradanOl(kalit) {
    try {
      const data = JSON.parse(localStorage.getItem(`tarix-karta:${kalit}`));
      return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch (e) {
      if (!(e instanceof SyntaxError)) xotiraXatosi = true;
      return {};
    }
  }

  function xotiragaYoz(kalit, data) {
    try {
      localStorage.setItem(`tarix-karta:${kalit}`, JSON.stringify(data));
    } catch {
      xotiraXatosi = true;
      xabar("Brauzerga saqlab bo‘lmadi. O‘zgarishlar shu sahifa ochiq turguncha amal qiladi.");
    }
  }

  const xomHolat = xotiradanOl("holat");
  const kunlar = xotiradanOl("kunlar");
  const xomSozlama = xotiradanOl("sozlama");
  const holatlar = new Map(ids.flatMap((id) => {
    const h = xomHolat[id];
    return h?.soni > 0 && h.s > 0 && [h.s, h.d, h.due, h.oxirgi].every(Number.isFinite) ? [[id, h]] : [];
  }));
  const sozlama = {
    // Eski ilova «old» sukut qiymatini ham boshqa sozlamalar bilan birga yozgan.
    yonalish: Object.hasOwn(YONALISH, xomSozlama.yonalish)
      && (xomSozlama.yonalish !== "old" || xomSozlama.yonalishTanlangan === true) ? xomSozlama.yonalish : "orqa",
    yonalishTanlangan: xomSozlama.yonalishTanlangan === true || xomSozlama.yonalish === "aralash",
    bahoTugmalari: xomSozlama.bahoTugmalari === "4" ? "4" : "2",
    mashqUsuli: xomSozlama.mashqUsuli === "test" ? "test" : "karta",
    maqsad: MAQSADLAR.some(([r]) => r === xomSozlama.maqsad) ? xomSozlama.maqsad : fsrs.MAQSAD,
    yangiKunlik: Number.isInteger(xomSozlama.yangiKunlik) && xomSozlama.yangiKunlik >= 0 ? xomSozlama.yangiKunlik : 20,
    imtihon: sanaOl(xomSozlama.imtihon) == null ? "" : xomSozlama.imtihon,
  };

  function sozlamaniSaqlash(yangi) {
    if (Object.hasOwn(yangi, "yonalish")) sozlama.yonalishTanlangan = true;
    Object.assign(sozlama, yangi);
    xotiragaYoz("sozlama", sozlama);
  }

  function sanaOl(kalit) {
    const t = fsrs.sanaOl(kalit);
    return t != null && fsrs.kunKaliti(t) === kalit ? t : null;
  }

  function imtihonOl(hozir) {
    const imtihon = sanaOl(sozlama.imtihon);
    return imtihon > fsrs.kunBoshi(hozir) ? imtihon : null;
  }

  function bahoniSaqlash(id, natija, hozir) {
    const avvalgi = holatlar.get(id);
    const kun = fsrs.kunKaliti(hozir);
    const avvalgiKun = kunlar[kun];
    const jami = { yangi: 0, takror: 0, ...avvalgiKun };
    jami[avvalgi ? "takror" : "yangi"]++;
    kunlar[kun] = jami;
    holatlar.set(id, natija);
    saqla();
    return () => {
      if (avvalgi) holatlar.set(id, avvalgi);
      else holatlar.delete(id);
      if (avvalgiKun) kunlar[kun] = avvalgiKun;
      else delete kunlar[kun];
      saqla();
    };
  }

  function saqla() {
    // Hozircha katalogda yo‘q kartochkalarning holati ham saqlanadi.
    for (const id of ids) {
      if (holatlar.has(id)) xomHolat[id] = holatlar.get(id);
      else delete xomHolat[id];
    }
    xotiragaYoz("holat", xomHolat);
    xotiragaYoz("kunlar", kunlar);
  }

  window.kartochkalar = (kalit, data) => {
    const mavzu = mavzular.get(kalit);
    if (!mavzu?.k) return;
    kesh.set(kalit, data.kartalar.map((k) => ({ ...k, mavzu })));
  };

  function mavzuniYukla(mavzu) {
    const { kalit, sinf, raqam } = mavzu;
    if (kesh.has(kalit)) return Promise.resolve(kesh.get(kalit));
    if (yuklanayotgan.has(kalit)) return yuklanayotgan.get(kalit);
    const vada = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `malumot/${sinf}/${raqam}.js?v=${encodeURIComponent(window.VERSIYA)}`;
      script.onload = () => {
        script.remove();
        const data = kesh.get(kalit);
        if (data) resolve(data);
        else reject(new Error(kalit));
      };
      script.onerror = () => { script.remove(); reject(new Error(kalit)); };
      document.head.append(script);
    }).finally(() => yuklanayotgan.delete(kalit));
    yuklanayotgan.set(kalit, vada);
    return vada;
  }

  async function sinfKartalari(sinf, tur) {
    const mavzulari = tayyor.filter((m) => m.sinf === sinf && m.k.some(([, t]) => t === tur));
    const natijalar = await Promise.allSettled(mavzulari.map(mavzuniYukla));
    return natijalar.flatMap((r) => r.status === "fulfilled" ? r.value.filter((k) => k.tur === tur) : []);
  }

  function rejaVaNavbat(hozir = Date.now()) {
    const yangilar = ids.filter((id) => !holatlar.has(id));
    const faol = [...holatlar]
      .filter(([, h]) => fsrs.muddatiKelgan(h, hozir))
      .map(([id, h]) => ({ id, due: h.due, r: fsrs.eslash(h, hozir) }))
      .sort((a, b) => a.r - b.r || a.due - b.due);
    const imtihon = imtihonOl(hozir);
    const reja = fsrs.reja({ holatlar, yangilar, hozir, imtihon, maqsad: sozlama.maqsad, yangiKunlik: sozlama.yangiKunlik, bugunYangi: kunlar[fsrs.kunKaliti(hozir)]?.yangi ?? 0 });
    const takror = faol.map(({ id }) => id);
    const yangi = yangilar.slice(0, reja.kunlar[0].yangi);
    return { reja, takror, yangi, imtihon };
  }

  function turBelgisi(tur) { return `<span class="tur-belgi" data-tur="${tur}">${TUR[tur]}</span>`; }

  const dsrYorligi = ({ d, s, r }) => `Qiyinlik: ${d}, Barqarorlik: ${s}, Eslash ehtimoli: ${r}`;
  const dsrQisqa = ({ d, s, r }, royxatda) => royxatda ? `R: ${r} · S: ${s} · D: ${d}` : `D: ${d} · S: ${s} · R: ${r}`;

  function dsrBelgi(id, hozir, royxatda = false) {
    const dsr = fsrs.dsr(holatlar.get(id), hozir);
    if (dsr.yangi) return royxatda ? "" : '<span class="dsr-belgi" data-toifa="yangi">Yangi kartochka</span>';
    const { toifa } = dsr;
    const yorliq = matn(dsrYorligi(dsr));
    const nom = toifa === "muhrlangan" ? "Muhrlangan" : "O‘rganilmoqda";
    return `<span class="dsr-belgi" data-toifa="${toifa}"><span data-dsr="${matn(id)}" title="${yorliq}" role="img" aria-label="${yorliq}">${dsrQisqa(dsr, royxatda)}</span>${royxatda ? `<span class="dsr-toifa">${nom}</span>` : ""}</span>`;
  }

  function dsrYangila() {
    if (document.hidden) return;
    const hozir = Date.now();
    for (const belgi of ilova.querySelectorAll("[data-dsr]")) {
      const dsr = fsrs.dsr(holatlar.get(belgi.dataset.dsr), hozir);
      if (dsr.yangi) continue;
      const yorliq = dsrYorligi(dsr);
      if (belgi.title === yorliq) continue;
      belgi.title = yorliq;
      belgi.setAttribute("aria-label", yorliq);
      belgi.textContent = dsrQisqa(dsr, belgi.closest("summary"));
    }
  }

  function imtihonTayyorligi(reja, eslash) {
    const qamrov = ids.length ? holatlar.size / ids.length : 0;
    const bashorat = reja.imtihonR;
    const asos = bashorat ?? eslash ?? 0;
    return {
      qiymat: foiz(asos * qamrov),
      izoh: bashorat != null
        ? `Imtihon kuniga FSRS bashorati (${foiz(bashorat)}) × hozirgi qamrov (${foiz(qamrov)}).`
        : `Ko‘rilgan kartochkalar bo‘yicha joriy eslash (${foiz(eslash)}) × qamrov (${foiz(qamrov)}).`,
    };
  }

  const tayyorlikHtml = ({ qiymat, izoh }) => `<div class="imtihon-tayyorlik">
    <p>🎯 Imtihonga tayyorlik: <strong>${qiymat}</strong></p><small>${izoh}</small>
  </div>`;

  function rejaHtml({ reja, imtihon }, hozir, tayyorlik) {
    const imtihonSana = sanaOl(sozlama.imtihon);
    let izoh = "Keyingi 14 kun uchun yangi kartochkalar va takrorlar soni.";
    if (imtihon) izoh = `${imtihonSanaYozuvi(sozlama.imtihon)} · Imtihongacha ${reja.qoldi} kun`;
    else if (imtihonSana != null) izoh = imtihonSana === fsrs.kunBoshi(hozir) ? "Imtihon bugun." : "Belgilangan imtihon sanasi o‘tgan.";
    const engKop = Math.max(1, reja.kunlar.reduce((max, k) => Math.max(max, k.yangi + k.takror), 0));
    const jami = reja.kunlar.reduce((son, k) => ({ yangi: son.yangi + k.yangi, takror: son.takror + k.takror }), { yangi: 0, takror: 0 });
    const kunSoni = reja.kunlar.length;
    const ortachaVaqt = fsrs.taxminiyDaqiqa(jami.yangi / kunSoni, jami.takror / kunSoni);
    return `<section class="panel reja-panel" aria-labelledby="imtihon-nomi">
      <div class="bolim-bosh">
        <div><h2 id="imtihon-nomi">🎯 Imtihon sanasi va kunlik reja</h2><p>${izoh}</p></div>
        ${tugma("#/sozlama", imtihonSana == null ? "Imtihon sanasini belgilash" : "Sanani o‘zgartirish")}
      </div>
      ${tayyorlikHtml(tayyorlik)}
      <dl class="reja-xulosa">
        <div><dt>Kunlik o‘rtacha vaqt</dt><dd>~${ortachaVaqt} daq</dd></div>
        ${imtihon ? `<div><dt>Kunlik yangi kartochkalar</dt><dd>${reja.yangiKunlik}</dd></div>
        <div><dt>Imtihon kuni kutilayotgan eslash cho‘qqisi</dt><dd>${foiz(reja.imtihonR)} <small>90–93% maqsadli hudud</small></dd></div>` : ""}
        ${imtihon && reja.yangiOxiri ? `<div><dt>Yangi kartochkalar tugaydi</dt><dd>${qisqaSana(reja.yangiOxiri)}</dd></div>` : ""}
      </dl>
      <details class="reja-jadval" open>
        <summary>Kunlar bo‘yicha reja</summary>
        <p class="mayda">Hisobda har bir baho «Yaxshi» deb olinadi. Maqsadli eslash: ${foiz(sozlama.maqsad)}.</p>
        <div class="jadval-orama" tabindex="0" role="region" aria-label="Kunlik reja jadvali">
          <table><thead><tr><th scope="col">Sana</th><th scope="col">Yangi</th><th scope="col">Takror</th><th scope="col">Vaqt</th><th scope="col" class="reja-diagramma">Kunlik yuklama</th></tr></thead><tbody>
            ${reja.kunlar.map((k, i) => `<tr><th scope="row"><time datetime="${k.sana}">${i ? qisqaSana(k.sana) : "Bugun"}</time></th><td>${k.yangi}</td><td>${k.takror}</td><td class="reja-vaqt">~${fsrs.taxminiyDaqiqa(k.yangi, k.takror)} daq</td><td class="reja-diagramma"><span class="diagramma" aria-hidden="true"><span style="width:${k.yangi * 100 / engKop}%"></span><span style="width:${k.takror * 100 / engKop}%"></span></span></td></tr>`).join("")}
          </tbody></table>
        </div>
      </details>
    </section>`;
  }

  function imtihonSanaYozuvi(kalit) {
    return `${kalit.slice(0, 4)}-yil ${qisqaSana(kalit)}`;
  }

  function boshSahifa() {
    const hozir = Date.now();
    const navbat = rejaVaNavbat(hozir);
    const { takror, yangi } = navbat;
    const jami = takror.length + yangi.length;
    const muhrlangan = [...holatlar.values()].filter((h) => fsrs.toifa(h) === "muhrlangan").length;
    const organilmoqda = holatlar.size - muhrlangan;
    const eslash = holatlar.size ? [...holatlar.values()].reduce((a, h) => a + fsrs.eslash(h, hozir), 0) / holatlar.size : null;
    const tayyorlik = imtihonTayyorligi(navbat.reja, eslash);
    ilova.innerHTML = `${sarlavha("O‘zbekiston tarixi", "6–11-sinf darsliklari asosida. Kartochkalarni yeching va kerakli vaqtda takrorlang.")}
      <div class="bosh-panellar">
        <section class="panel navbat-panel" aria-labelledby="navbat-nomi">
          <h2 id="navbat-nomi">🔥 Bugungi takrorlash navbati</h2>
          <p class="katta-raqam">${jami} <span>kartochka</span></p>
          <div class="navbat-taqsimot"><span><b>${takror.length}</b> takror</span><span><b>${yangi.length}</b> yangi</span></div>
          <p class="navbat-vaqt">⏱️ Taxminiy vaqt: ~${fsrs.taxminiyDaqiqa(yangi.length, takror.length)} daqiqa</p>
          <div class="amallar">${jami ? tugma("#/mashq/bugun", "Bugungi mashqni boshlash", true) : '<p>Bugungi navbat bo‘sh.</p>'}
            ${jami > SPRINT_TANLOV ? tugma("#/mashq/sprint", `⏱️ 15 daqiqalik sprint (${SPRINT_TANLOV} ta eng zarur)`) : ""}</div>
        </section>
        <section class="panel xotira-panel" aria-labelledby="xotira-nomi">
          <h2 id="xotira-nomi">Faol xotira</h2>
          <p class="katta-raqam">${holatlar.size} <span>/ ${ids.length} kartochka</span></p>
          <div class="xotira-chizigi" role="progressbar" aria-label="Faol xotira" aria-valuemin="0" aria-valuemax="${ids.length}" aria-valuenow="${holatlar.size}" aria-valuetext="${ids.length} kartochkadan ${holatlar.size} tasi ko‘rilgan">
            <span style="width:${muhrlangan * 100 / ids.length}%"></span><span style="width:${organilmoqda * 100 / ids.length}%"></span>
          </div>
          <div class="xotira-belgilar"><span>${muhrlangan} muhrlangan</span><span>${organilmoqda} o‘rganilmoqda</span></div>
          <div class="eslash"><span>🧠 Eslash ehtimoli <small>Ko‘rilgan kartochkalar bo‘yicha o‘rtacha</small></span><strong>${foiz(eslash)}</strong></div>
          ${tayyorlikHtml(tayyorlik)}
        </section>
      </div>
      <section class="sinflar-bolim" aria-labelledby="sinflar-nomi">
        <div class="bolim-bosh"><h2 id="sinflar-nomi">Sinflar</h2><a class="matn-havola" href="#/katalog">Butun katalog</a></div>
        <ul class="sinflar-royxati">${[...sinflar.values()].map(({ sinf, davr }) => {
          const mavzularSoni = tayyor.filter((m) => m.sinf === sinf).length;
          return `<li><a class="sinf-karta" href="${bogin(sinf)}"><strong>${sinf}-sinf</strong><span>${matn(davr)}</span><small>${mavzularSoni} mavzu tayyor</small></a></li>`;
        }).join("")}</ul>
      </section>
      ${rejaHtml(navbat, hozir, tayyorlik)}`;
  }

  function sinfSahifasi(sinf) {
    const { davr, boblar } = sinflar.get(sinf);
    const sinfMavzulari = tayyor.filter((m) => m.sinf === sinf);
    const bosh = `<a class="matn-havola" href="#/">Bosh sahifa</a>`;
    ilova.innerHTML = `${sarlavha(`${sinf}-sinf`, davr, bosh)}
      <div class="amallar">${sinfMavzulari.length ? tugma(`#/mashq/${sinf}`, "Sinf bo‘yicha mashq", true) : ""}${tugma(`#/katalog?sinf=${sinf}`, "Sinf katalogi")}</div>
      ${boblar.map((bob) => `<section class="bob"><h2>${matn(bob.nomi)}</h2><ul class="mavzu-royxati">
        ${bob.mavzular.map(({ raqam, belgi, nomi }) => {
          const k = mavzular.get(`${sinf}-${raqam}`).k;
          const mazmun = `<span class="mavzu-belgi">${matn(belgi)}</span><strong>${matn(nomi)}</strong><small>${k ? `${k.length} kartochka` : "Tayyorlanmoqda"}</small>`;
          return `<li>${k ? `<a class="mavzu-qator" href="${bogin(sinf, raqam)}">${mazmun}</a>` : `<div class="mavzu-qator kutilmoqda">${mazmun}</div>`}</li>`;
        }).join("")}</ul></section>`).join("")}`;
  }

  function kartalarHtml(kartalar, katalog = false) {
    if (!kartalar.length) return '<p class="panel" role="status">Bu filtrlar bo‘yicha kartochka topilmadi.</p>';
    const hozir = Date.now();
    return `<ul class="kartalar-royxati">${kartalar.map((k) => `<li><details class="royxat-kartasi">
      <summary>${turBelgisi(k.tur)}<span class="royxat-mazmun"><strong>${matn(k.old)}</strong>${dsrBelgi(k.id, hozir, true)}</span></summary>
      <div class="karta-javobi"><p>${matn(k.orqa)}</p>
        ${k.i ? `<p class="mayda">${matn(k.i)}</p>` : ""}${k.y ? `<p class="mayda">Yangilangan manba · ${matn(k.y)}</p>` : ""}
        <p class="mayda">${katalog ? `<a class="matn-havola" href="${bogin(k.mavzu.sinf, k.mavzu.raqam)}">${k.mavzu.sinf}-sinf · ${matn(k.mavzu.nomi)}</a> · ` : ""}${k.b}-bet</p>
      </div></details></li>`).join("")}</ul>`;
  }

  function mavzuSahifasi(m, kartalar) {
    ilova.innerHTML = `${sarlavha(m.nomi, `${m.belgi} · darslikning ${m.betlar.join("–")}-betlari · ${kartalar.length} kartochka`, `<a class="matn-havola" href="${bogin(m.sinf)}">${m.sinf}-sinf</a>`)}
      <div class="amallar">${tugma(`#/mashq/${m.kalit}`, "Mavzuni mashq qilish", true)}${tugma(`../testlar/index.html#/${m.sinf}/${m.raqam}`, "Mavzu testi")}</div>
      <section class="bob"><h2>Kartochkalar</h2>${kartalarHtml(kartalar)}</section>`;
  }

  function filtrOl(q) {
    return {
      tur: (q.get("tur") ?? "").split(",").filter((t) => Object.hasOwn(TUR, t)),
      sinf: (q.get("sinf") ?? "").split(",").filter((s) => sinflar.has(Number(s))).map(Number),
      q: q.get("q") ?? "",
    };
  }

  function filtrSatr({ tur, sinf, q }) {
    const yozuvlar = [];
    if (tur.length) yozuvlar.push(`tur=${tur.join(",")}`);
    if (sinf.length) yozuvlar.push(`sinf=${sinf.join(",")}`);
    if (q.trim()) yozuvlar.push(`q=${encodeURIComponent(q.trim())}`);
    return yozuvlar.length ? `?${yozuvlar.join("&")}` : "";
  }

  function sarala(kartalar, filtr) {
    const sozlar = norm(filtr.q).trim().split(/\s+/).filter(Boolean);
    return kartalar.filter((k) => {
      if (filtr.tur.length && !filtr.tur.includes(k.tur)) return false;
      if (filtr.sinf.length && !filtr.sinf.includes(k.mavzu.sinf)) return false;
      const yozuv = norm([k.old, k.orqa, k.i, k.y, k.mavzu.nomi, TUR[k.tur]].join(" "));
      return sozlar.every((s) => yozuv.includes(s));
    });
  }

  function katalog(kartalar, params) {
    const filtr = filtrOl(params);
    const katak = (nom, qiymat, yorliq, belgi) => `<label class="filtr-katak"><input type="checkbox" name="${nom}" value="${qiymat}"${belgi ? " checked" : ""}> <span>${yorliq}</span></label>`;
    ilova.innerHTML = `${sarlavha("Kartochkalar katalogi")}
      <form class="panel filtrlar" id="filtrlar" role="search" aria-label="Kartochkalarni filtrlash">
        <label class="maydon" for="qidiruv"><span>Kartochka qidirish</span><input id="qidiruv" type="search" name="q" value="${matn(filtr.q)}" placeholder="Masalan, Somoniylar" autocomplete="off"></label>
        <fieldset><legend>Kartochka turi</legend><div class="kataklar">${Object.entries(TUR).map(([t, nom]) => katak("tur", t, nom, filtr.tur.includes(t))).join("")}</div></fieldset>
        <fieldset><legend>Sinf</legend><div class="kataklar">${[...sinflar.keys()].map((s) => katak("sinf", s, `${s}-sinf`, filtr.sinf.includes(s))).join("")}</div></fieldset>
      </form>
      <section class="bob" aria-labelledby="katalog-sanoq"><div class="bolim-bosh katalog-bosh"><h2 id="katalog-sanoq" aria-live="polite"></h2><div id="katalog-amallar"></div></div><div id="katalog-royxat"></div></section>`;
    const form = ilova.querySelector("#filtrlar");
    function yangila(f) {
      const mos = sarala(kartalar, f);
      ilova.querySelector("#katalog-sanoq").textContent = `${mos.length} ta kartochka`;
      ilova.querySelector("#katalog-amallar").innerHTML = mos.length ? tugma(`#/mashq/katalog${filtrSatr(f)}`, "Filtrlangan kartochkalarni mashq qilish", true) : "";
      ilova.querySelector("#katalog-royxat").innerHTML = kartalarHtml(mos, true);
    }
    yangila(filtr);
    form.addEventListener("submit", (e) => e.preventDefault());
    form.addEventListener("input", () => {
      const data = new FormData(form);
      const f = { tur: data.getAll("tur"), sinf: data.getAll("sinf").map(Number), q: data.get("q") };
      const hash = `#/katalog${filtrSatr(f)}`;
      // Faqat hash o‘zgaradi, shu sababli fayldan ochilganda ham so‘rov ishlaydi.
      if (location.hash !== hash) history.replaceState(null, "", hash);
      yangila(f);
    });
  }

  function sozlamalar() {
    const tanlov = (nom, yorliq, variantlar) => `<label class="maydon"><span>${yorliq}</span><select name="${nom}">${variantlar.map(([k, v]) => `<option value="${k}"${sozlama[nom] === k ? " selected" : ""}>${matn(v)}</option>`).join("")}</select></label>`;
    ilova.innerHTML = `${sarlavha("Sozlamalar")}
      <form class="panel sozlama-form" id="sozlama-form">
        ${tanlov("yonalish", "Kartochka yo‘nalishi", Object.entries(YONALISH))}
        ${tanlov("bahoTugmalari", "Baholash rejimi", [["2", "2 tugma"], ["4", "4 tugma (Ekspert)"]])}
        ${tanlov("mashqUsuli", "Mashq usuli", [["karta", "🗂️ 3D Kartochka"], ["test", "⚡ Variantli Test (Avto-baho)"]])}
        ${tanlov("maqsad", "Maqsadli eslab qolish darajasi (Desired Retention)", MAQSADLAR)}
        <label class="maydon"><span>Kunlik yangi kartochkalar</span><input type="number" name="yangiKunlik" required min="0" step="1" value="${sozlama.yangiKunlik}" aria-describedby="kvota-izoh"><small id="kvota-izoh">Imtihon sanasi belgilanmasa, shu miqdor ishlatiladi.</small></label>
        <label class="maydon"><span>Imtihon sanasi</span><input type="date" name="imtihon" max="9999-12-31" value="${matn(sozlama.imtihon)}" aria-describedby="imtihon-izoh"><small id="imtihon-izoh">Sana kiritilsa, kunlik yangi kartochkalar sonini FSRS hisoblaydi.</small></label>
        <div class="amallar"><button class="tugma asosiy" type="submit">Saqlash</button>${tugma("#/", "Kunlik rejani ko‘rish")}</div>
        <p id="sozlama-xabar" class="mayda" role="status">${xotiraXatosi ? "Brauzer xotirasiga kirib bo‘lmadi." : ""}</p>
      </form>`;
    const form = ilova.querySelector("#sozlama-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const sana = data.get("imtihon");
      const kvota = form.elements.yangiKunlik;
      if (!Number.isSafeInteger(kvota.valueAsNumber)) {
        kvota.setCustomValidity("Butun son kiriting.");
        kvota.reportValidity();
        kvota.setCustomValidity("");
        return;
      }
      if (sana && sanaOl(sana) == null) return;
      sozlamaniSaqlash({
        yonalish: data.get("yonalish"), bahoTugmalari: data.get("bahoTugmalari"),
        mashqUsuli: data.get("mashqUsuli"), maqsad: Number(data.get("maqsad")),
        yangiKunlik: kvota.valueAsNumber, imtihon: sana,
      });
      ilova.querySelector("#sozlama-xabar").textContent = xotiraXatosi ? "Sozlamalar shu sahifa ochiq turguncha amal qiladi." : "Sozlamalar saqlandi.";
    });
  }

  function mashqTanla(kod, params) {
    if (kod === "bugun" || kod === "sprint") {
      const { takror, yangi } = rejaVaNavbat();
      const sprint = kod === "sprint";
      const navbat = [...takror, ...yangi];
      const tanlangan = sprint ? navbat.slice(0, SPRINT_TANLOV) : navbat;
      const tanlanganSet = new Set(tanlangan);
      return { nom: sprint ? "⏱️ 15 daqiqalik sprint" : "Bugungi mashq", orqaga: "#/", mavzulari: tayyor.filter((m) => m.k.some(([id]) => tanlanganSet.has(id))), tanlangan };
    }
    if (kod === "katalog") {
      const filtr = filtrOl(params);
      return { nom: "Katalog mashqi", orqaga: `#/katalog${filtrSatr(filtr)}`, mavzulari: tayyor, filtr };
    }
    const sinf = Number(kod);
    if (sinflar.has(sinf)) return { nom: `${sinf}-sinf mashqi`, orqaga: bogin(sinf), mavzulari: tayyor.filter((m) => m.sinf === sinf) };
    const mavzu = mavzular.get(kod);
    if (mavzu?.k) return { nom: mavzu.nomi, orqaga: bogin(mavzu.sinf, mavzu.raqam), mavzulari: [mavzu] };
    return null;
  }

  function sahifaYoq() {
    ilova.innerHTML = `${sarlavha("Sahifa topilmadi")}<div class="amallar">${tugma("#/", "Bosh sahifaga qaytish", true)}</div>`;
  }

  async function yonalt() {
    const token = ++marshrut;
    mashqniYop?.();
    mashqniYop = null;
    const [yol, sorov = ""] = (location.hash || "#/").slice(1).split("?", 2);
    const params = new URLSearchParams(sorov);
    const qismlar = yol.replace(/^\//, "").replace(/\/$/, "").split("/");
    const [bolim, s, r] = qismlar;
    const faol = bolim === "katalog" || bolim === "sozlama" ? bolim : "bosh";
    for (const a of document.querySelectorAll("[data-bolim]")) {
      if (a.dataset.bolim === faol && (faol !== "bosh" || !bolim)) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    ilova.classList.toggle("mashq-sahifa", bolim === "mashq");
    window.scrollTo(0, 0);
    const yukla = async (mavzulari) => {
      ilova.innerHTML = '<p class="xabar" role="status">Kartochkalar yuklanmoqda…</p>';
      return (await Promise.all(mavzulari.map(mavzuniYukla))).flat();
    };
    try {
      if (!bolim && qismlar.length === 1) boshSahifa();
      else if (bolim === "sozlama" && qismlar.length === 1) sozlamalar();
      else if (bolim === "sinf" && sinflar.has(Number(s)) && qismlar.length === 2) sinfSahifasi(Number(s));
      else if (bolim === "sinf" && qismlar.length === 3 && mavzular.get(`${s}-${r}`)?.k) {
        const m = mavzular.get(`${s}-${r}`);
        const kartalar = await yukla([m]);
        if (token !== marshrut) return;
        mavzuSahifasi(m, kartalar);
      } else if (bolim === "katalog" && qismlar.length === 1) {
        const kartalar = await yukla(tayyor);
        if (token !== marshrut) return;
        katalog(kartalar, params);
      } else if (bolim === "mashq" && qismlar.length === 2) {
        const mashq = mashqTanla(s, params);
        if (!mashq) sahifaYoq();
        else {
          const mavzuKartalari = await yukla(mashq.mavzulari);
          if (token !== marshrut) return;
          let kartalar = mavzuKartalari;
          if (mashq.tanlangan) {
            const indeks = new Map(kartalar.map((k) => [k.id, k]));
            kartalar = mashq.tanlangan.map((id) => indeks.get(id)).filter(Boolean);
          } else if (mashq.filtr) kartalar = sarala(kartalar, mashq.filtr);
          mashqniYop = window.KartaMashqi({
            ilova, ...mashq, kartalar, mavzuKartalari, sinfKartalari, sozlama, sozlamaniSaqlash,
            holatlar, imtihonOl, bahoniSaqlash, xabar, matn, tugma, turBelgisi, dsrBelgi,
          });
        }
      } else sahifaYoq();
      document.title = `${ilova.querySelector("h1")?.textContent || "O‘zbekiston tarixi"} | Aqlli kartochkalar`;
      ilova.focus({ preventScroll: true });
    } catch (error) {
      if (token !== marshrut) return;
      console.error(error);
      ilova.innerHTML = `${sarlavha("Sahifa yuklanmadi")}<div class="amallar"><button type="button" class="tugma asosiy">Qayta urinish</button>${tugma("#/", "Bosh sahifa")}</div>`;
      ilova.querySelector("button").addEventListener("click", yonalt);
    }
  }

  document.querySelector(".otish").addEventListener("click", (e) => { e.preventDefault(); ilova.focus(); });
  setInterval(dsrYangila, 30_000);
  document.addEventListener("visibilitychange", dsrYangila);
  window.addEventListener("hashchange", yonalt);
  yonalt();
})();
