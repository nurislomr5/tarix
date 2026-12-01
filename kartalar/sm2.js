/* FSRS-6 (Free Spaced Repetition Scheduler) – DSR modeli. DOM’siz, sof funksiyalar: brauzerda va sinov.mjs da (vm) ishlaydi.
   Fayl nomi tarixiy (avval SM-2 edi). Global: FSRS.

   Holat: { d, s, due, oxirgi, soni, lapse, bosqich }
     d – qiyinlik (Difficulty) 1..10; s – barqarorlik (Stability), kun: shu kun o‘tganda eslash ehtimoli 90 % ga tushadi;
     due – keyingi ko‘rinish (ms); oxirgi – oxirgi baho vaqti; soni – ko‘rishlar; lapse – «Bilmadim»lar;
     bosqich – 1: qayta o‘rganish («Bilmadim»dan keyin 1 daqiqa), 2: takrorlash.
   Eslash ehtimoli (Retrievability): R(t, S) = (1 + F·t/S)^(−w20), F = 0.9^(−1/w20) − 1, ya’ni R(S, S) = 0.9. */
"use strict";
(() => {
  // FSRS-6 standart parametrlari (w0..w20)
  const W = Object.freeze([0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542]);
  const KUN = 86_400_000;
  const DAQIQA = 60_000;
  const SPRINT_KARTA = 35;
  const MAQSAD = 0.9; // kundalik maqsad – 90 % eslash
  const IMTIHON_R = 0.92; // imtihon kuni cho‘qqisi (90–93 % oralig‘i o‘rtasi)
  const MUHR = 21; // barqarorlik shu kundan oshsa – «xotiraga muhrlangan»
  const ENG_UZOQ = 3650;
  const BAHO = { bilmadim: 1, qiyin: 2, yaxshi: 3, oson: 4 };
  const TUGMALAR = ["bilmadim", "qiyin", "yaxshi", "oson"];
  const DECAY = -W[20];
  const F = Math.pow(0.9, 1 / DECAY) - 1;

  const cheg = (x, a, b) => Math.min(b, Math.max(a, x));
  const maqsadOl = (qiymat) => Number.isFinite(qiymat) ? cheg(qiymat, 0.70, 0.97) : MAQSAD;
  const kunBoshi = (t, qosh = 0) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + qosh); return d.getTime(); };
  const kunOxiri = (t) => kunBoshi(t, 1) - 1;
  const kunFarqi = (a, b) => Math.round((kunBoshi(b) - kunBoshi(a)) / KUN);
  const kunKaliti = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  /** "2027-05-20" -> shu kun boshi (mahalliy vaqt) yoki null */
  const sanaOl = (k) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(k || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]).getTime() : null; };

  // ---------- FSRS-6 formulalari ----------
  /** eslash ehtimoli: t kun o‘tgach */
  const R = (t, s) => Math.pow(1 + (F * Math.max(0, t)) / s, DECAY);
  /** r ehtimolgacha tushish uchun kerak kunlar (yaxlitlanmagan) */
  const oraliqXom = (s, r = MAQSAD) => (s / F) * (Math.pow(r, 1 / DECAY) - 1);
  const oraliq = (s, r = MAQSAD) => cheg(Math.round(oraliqXom(s, r)), 1, ENG_UZOQ);
  const boshS = (g) => Math.max(W[g - 1], 0.01);
  const boshDXom = (g) => W[4] - Math.exp(W[5] * (g - 1)) + 1;
  const boshD = (g) => cheg(boshDXom(g), 1, 10);
  /** qiyinlik: chiziqli so‘nish + o‘rtachaga qaytish */
  function keyingiD(d, g) {
    const delta = -W[6] * (g - 3);
    const d2 = d + (delta * (10 - d)) / 9;
    return cheg(W[7] * boshDXom(4) + (1 - W[7]) * d2, 1, 10);
  }
  /** eslaganda barqarorlik o‘sishi */
  const eslashS = (d, s, r, g) =>
    s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  /** unutganda (lapse) barqarorlik */
  const unutishS = (d, s, r) =>
    Math.min(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]), s / Math.exp(W[17] * W[18]));
  /** shu kunning o‘zida takror (qisqa muddatli) */
  function qisqaS(s, g) {
    let k = Math.exp(W[17] * (g - 3 + W[18])) * Math.pow(s, -W[19]);
    if (g >= 3) k = Math.max(k, 1);
    return s * k;
  }

  /** deterministik ±5 % (urug‘ – id va ko‘rishlar soni): bir kuni ko‘rilganlar bir kunga to‘planib qolmasin */
  function yoy(i, urug) {
    if (i < 3) return i;
    let x = 2166136261;
    for (const c of String(urug)) x = Math.imul(x ^ c.charCodeAt(0), 16777619);
    const k = ((x >>> 0) % 1001) / 1000 - 0.5; // −0.5..0.5
    return Math.max(1, Math.round(i * (1 + k * 0.1)));
  }

  /**
   * Imtihon: oraliq imtihondan oshib ketsa va imtihon kuni R < 92 % bo‘lsa – imtihondan oldingi shunday ENG ERTA kun tanlanadi,
   * u kuni «Yaxshi» bilan takrorlansa imtihon kuni R ≥ 92 % bo‘ladi. Eng erta kun – cho‘qqi 92 % atrofida bo‘ladi
   * va takrorlar imtihon arafasiga to‘planib qolmaydi.
   */
  function imtihongaMosla(i, d, s, qoldi) {
    if (!(qoldi >= 2) || i < qoldi || R(qoldi, s) >= IMTIHON_R) return i;
    const d2 = keyingiD(d, 3);
    for (let k = 1; k < qoldi; k++) {
      if (R(qoldi - k, eslashS(d2, s, R(k, s), 3)) >= IMTIHON_R) return k;
    }
    return qoldi - 1;
  }

  /**
   * To‘rt bahoning har biridan keyingi holat: { bilmadim, qiyin, yaxshi, oson }, har birida i – oraliq (kun; bilmadim uchun 0).
   * opts: { id, imtihon, maqsad } – imtihon: kun boshi (ms), maqsad: 0.70..0.97.
   */
  function rejalar(holat, hozir = Date.now(), opts = {}) {
    const h = holat && holat.soni ? holat : null;
    const maqsad = maqsadOl(opts.maqsad);
    const qoldi = opts.imtihon ? kunFarqi(hozir, opts.imtihon) : 0;
    const t = h ? kunFarqi(h.oxirgi, hozir) : 0;
    const r = h ? R(t, h.s) : 1;
    const natija = {};
    for (const tugma of TUGMALAR) {
      const g = BAHO[tugma];
      let d, s;
      if (!h) { d = boshD(g); s = boshS(g); }
      else {
        d = keyingiD(h.d, g);
        if (t === 0) s = qisqaS(h.s, g); // shu kunning o‘zida (masalan, «Bilmadim»dan 1 daqiqa keyin)
        else s = g === 1 ? unutishS(h.d, h.s, r) : eslashS(h.d, h.s, r, g);
      }
      s = cheg(s, 0.01, ENG_UZOQ);
      const asos = { d: Math.round(d * 1000) / 1000, s: Math.round(s * 1000) / 1000, oxirgi: hozir, soni: (h?.soni ?? 0) + 1, lapse: h?.lapse ?? 0 };
      if (g === 1) {
        // «Bilmadim»: 1 daqiqadan keyin shu mashqda qaytadi; takrorlanayotgan kartochka uchun – lapse
        natija[tugma] = { ...asos, i: 0, due: hozir + DAQIQA, bosqich: 1, lapse: asos.lapse + (h && h.bosqich === 2 ? 1 : 0) };
      } else natija[tugma] = { ...asos, i: yoy(oraliq(s, maqsad), `${opts.id ?? ""}:${asos.soni}:${g}`), bosqich: 2 };
    }
    // tartib: Qiyin ≤ Yaxshi < Oson
    const { qiyin: q, yaxshi: y, oson: o } = natija;
    q.i = Math.min(q.i, y.i);
    y.i = Math.max(y.i, q.i + (h ? 1 : 0));
    o.i = Math.max(o.i, y.i + 1);
    for (const x of [q, y, o]) {
      x.i = imtihongaMosla(x.i, x.d, x.s, qoldi);
      x.due = kunBoshi(hozir, x.i);
    }
    return natija;
  }
  const baholash = (holat, tugma, hozir = Date.now(), opts = {}) => {
    if (!BAHO[tugma]) throw new Error("noma’lum baho: " + tugma);
    return rejalar(holat, hozir, opts)[tugma];
  };

  function avtoBaho(togrimi, soniya) {
    if (!togrimi) return "bilmadim";
    if (soniya <= 4) return "oson";
    if (soniya <= 10) return "yaxshi";
    return "qiyin";
  }

  /** tugma ustidagi yozuv */
  const muddatMatn = (x) => {
    if (!x.i) return "1 daq";
    if (x.i < 45) return `${x.i} kun`;
    if (x.i < 365) return `${Math.round(x.i / 30)} oy`;
    return `${(x.i / 365).toFixed(1).replace(".0", "").replace(".", ",")} yil`;
  };

  /** hozirgi eslash ehtimoli (0..1); ko‘rilmagan bo‘lsa null */
  const eslash = (h, hozir = Date.now()) => (h && h.soni ? R((hozir - h.oxirgi) / KUN, h.s) : null);
  /** yangi | organilmoqda | muhrlangan */
  const toifa = (h) => (!h || !h.soni ? "yangi" : h.s >= MUHR && h.bosqich === 2 ? "muhrlangan" : "organilmoqda");
  const muddatiKelgan = (h, hozir = Date.now()) => !!h && h.soni > 0 && h.due <= kunOxiri(hozir);

  function dsr(holat, hozir = Date.now()) {
    const nom = toifa(holat);
    if (nom === "yangi") return { yangi: true, toifa: nom };
    const soat = holat.s * 24;
    let s;
    if (soat < 1) s = `${cheg(Math.round(soat * 60), 1, 59)} daqiqa`;
    else if (soat < 24) s = `${Math.min(23, Math.round(soat))} soat`;
    else s = muddatMatn({ i: Math.round(holat.s) });
    return {
      yangi: false, toifa: nom, d: `${cheg(holat.d, 1, 10).toFixed(1)}/10`, s,
      r: `${Math.round(eslash(holat, hozir) * 100)}%`,
    };
  }

  function taxminiyDaqiqa(yangi, takror) {
    const daqiqa = yangi * 0.5 + takror * 0.25;
    return daqiqa > 0 ? Math.max(1, Math.round(daqiqa)) : 0;
  }

  /**
   * Imtihongacha kunlik reja (simulyatsiya: har takror «Yaxshi» deb olinadi).
   * holatlar – Map(id → holat), yangilar – hali ko‘rilmagan id lar (o‘rganish tartibida),
   * imtihon – kun boshi (ms) yoki null, yangiKunlik – imtihonsiz kunlik yangi kartochka,
   * ufq – imtihonsiz necha kun, maqsad – kundalik eslab qolish ehtimoli.
   * Natija: { kunlar: [{ sana, yangi, takror }], yangiKunlik, qoldi, imtihonR, yangiOxiri }
   */
  function reja({ holatlar, yangilar, hozir = Date.now(), imtihon = null, yangiKunlik = 20, ufq = 14, bugunYangi = 0, maqsad = MAQSAD }) {
    const qoldi = imtihon ? kunFarqi(hozir, imtihon) : 0;
    const imtihonli = qoldi >= 1;
    const kunSoni = imtihonli ? qoldi : ufq;
    // yangilar imtihondan bir necha kun oldin tugashi kerak (oxirgi kunlar – faqat takror)
    const zaxira = imtihonli ? cheg(Math.round(qoldi * 0.15), qoldi > 2 ? 1 : 0, 7) : 0;
    const yangiKun = imtihonli ? Math.max(1, qoldi - zaxira) : kunSoni;
    const kvota = imtihonli ? Math.ceil((yangilar.length + bugunYangi) / yangiKun) : yangiKunlik;
    const kunlar = Array.from({ length: kunSoni }, (_, k) => ({ sana: kunKaliti(kunBoshi(hozir, k)), yangi: 0, takror: 0 }));
    const opts = { imtihon: imtihonli ? imtihon : null, maqsad };
    const tekshir = [];
    // mavjud kartochkalar
    for (const [id, h0] of holatlar) {
      let h = h0;
      if (!h?.soni) continue;
      for (let k = 0; k < kunSoni; k++) {
        const kun = kunBoshi(hozir, k);
        if (h.due > kunOxiri(kun)) continue;
        kunlar[k].takror++;
        h = baholash(h, "yaxshi", Math.max(hozir, kun + 12 * 3_600_000), { ...opts, id });
      }
      tekshir.push(h);
    }
    // yangi kartochkalar
    let n = 0;
    for (let k = 0; k < kunSoni && n < yangilar.length; k++) {
      const bugungi = Math.max(0, (k === 0 ? kvota - bugunYangi : kvota));
      for (let j = 0; j < bugungi && n < yangilar.length; j++, n++) {
        const id = yangilar[n];
        let h = null;
        kunlar[k].yangi++;
        for (let m = k; m < kunSoni; m++) {
          const kun = kunBoshi(hozir, m);
          if (h && h.due > kunOxiri(kun)) continue;
          if (h) kunlar[m].takror++;
          h = baholash(h, "yaxshi", Math.max(hozir, kun + 12 * 3_600_000), { ...opts, id });
        }
        tekshir.push(h);
      }
    }
    // imtihon kuni o‘rtacha eslash; ulgurmagan yangi kartochkalar 0 deb olinadi
    const jami = tekshir.length + (yangilar.length - n);
    const imtihonR = imtihonli && jami ? tekshir.reduce((a, h) => a + R((imtihon - h.oxirgi) / KUN, h.s), 0) / jami : null;
    let yangiOxiri = null;
    for (let k = kunlar.length - 1; k >= 0; k--) if (kunlar[k].yangi) { yangiOxiri = kunlar[k].sana; break; }
    return { kunlar, yangiKunlik: kvota, qoldi, imtihonR, yangiOxiri, ulgurmaydi: yangilar.length - n };
  }

  globalThis.FSRS = {
    W, KUN, DAQIQA, SPRINT_KARTA, MAQSAD, IMTIHON_R, MUHR, TUGMALAR,
    R, oraliq, oraliqXom, boshD, boshS, keyingiD, eslashS, unutishS, qisqaS,
    rejalar, baholash, avtoBaho, muddatMatn, eslash, toifa, dsr, muddatiKelgan, taxminiyDaqiqa, reja,
    kunBoshi, kunOxiri, kunFarqi, kunKaliti, sanaOl,
  };
})();
