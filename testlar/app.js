/* Mavzulashtirilgan testlar. Ikki fan: O‘zbekiston tarixi (sinf kodi "7") va Jahon tarixi ("j7").
   Sahifalar: #/7 – sinf mavzulari, #/7/1 – mavzu testi, #/jahon – fanning oxirgi sinfi; #/aralash – aralash.js, #/daftar – daftar.js da. */
"use strict";

const ilova = document.getElementById("ilova");
const SAVOLLAR = {}; // "6-1", "j7-3" -> mavzu fayli
const HARF = ["A", "B", "C", "D"];
const KICHIK = ["a", "b", "c", "d", "e"];

/** savollar/<sinf>/<raqam>.js va savollar/jahon/<sinf>/<raqam>.js fayllari shu funksiyani chaqiradi */
window.mavzu = (id, malumot) => { SAVOLLAR[id] = malumot; };

/* ---------- yordamchilar ---------- */
const xavfsiz = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ombor = {
  ol(k, d = null) { try { return JSON.parse(localStorage.getItem("tarix-test:" + k)) ?? d; } catch { return d; } },
  yoz(k, v) {
    try { v === null ? localStorage.removeItem("tarix-test:" + k) : localStorage.setItem("tarix-test:" + k, JSON.stringify(v)); }
    catch { /* xotira yopiq bo‘lsa natija saqlanmaydi */ }
  },
};
/** Urug‘dan takrorlanadigan tasodif: sahifa yangilansa ham variantlar joyi o‘zgarmaydi */
const tasodif = (urug) => () => {
  urug = (urug + 0x6d2b79f5) | 0;
  let t = Math.imul(urug ^ (urug >>> 15), 1 | urug);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const aralash = (arr, r) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const ketma = (n) => Array.from({ length: n }, (_, i) => i);
const ornlar = (n) => (n === 0 ? [[]] : ornlar(n - 1).flatMap((p) => ketma(n).map((i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
const guruhlar = (n, k) => ketma(1 << n).map((m) => ketma(n).filter((i) => (m >> i) & 1)).filter((g) => g.length === k);

/* ---------- savolni ekranga tayyorlash ---------- */
/** To‘g‘ri javobdan faqat bir-ikki o‘rni bilan farq qiladigan almashtirishlar – taxmin qilish qiyin bo‘lsin */
function yaqinOrnlar(togri, r) {
  const boshqa = ornlar(togri.length).map((p) => p.map((i) => togri[i])).filter((p) => p.some((x, i) => x !== togri[i]));
  const oxshash = (p) => p.some((x, i) => x === togri[i]);
  return [...aralash(boshqa.filter(oxshash), r), ...aralash(boshqa.filter((p) => !oxshash(p)), r)].slice(0, 3);
}
function tayyorla(s, urug) {
  const r = tasodif(urug);
  const yakun = (togri, xatolar, qoshimcha) => {
    const v = aralash([{ m: togri, ok: true }, ...xatolar.map((m) => ({ m, ok: false }))], r);
    return { variantlar: v.map((x) => x.m), javob: v.findIndex((x) => x.ok), ...qoshimcha };
  };
  if (s.s) return yakun(s.s[0], s.s.slice(1), {});
  if (s.moslik) {
    const n = s.moslik.length, chap = aralash(ketma(n), r), ong = aralash(ketma(n), r);
    const togri = chap.map((i) => ong.indexOf(i));
    const matn = (p) => p.map((j, i) => `${i + 1}–${KICHIK[j]}`).join(",  ");
    return yakun(matn(togri), yaqinOrnlar(togri, r).map(matn), { chap: chap.map((i) => s.moslik[i][0]), ong: ong.map((i) => s.moslik[i][1]) });
  }
  if (s.tartib) {
    let joy = aralash(ketma(s.tartib.length), r);
    if (joy.every((x, i) => x === i)) joy = [...joy.slice(1), joy[0]];
    const togri = ketma(s.tartib.length).map((i) => joy.indexOf(i));
    const matn = (p) => p.map((j) => j + 1).join(",  ");
    return yakun(matn(togri), yaqinOrnlar(togri, r).map(matn), { royxat: joy.map((i) => s.tartib[i]) });
  }
  // hukm: to‘g‘ri (xato: true bo‘lsa – noto‘g‘ri) hukmlar to‘plami so‘raladi
  const n = s.hukm.length, joy = aralash(ketma(n), r);
  const togri = ketma(n).filter((i) => s.hukm[joy[i]][1] === !s.xato);
  const k = togri.length;
  let boshqa = aralash(guruhlar(n, k).filter((g) => g.join() !== togri.join()), r);
  if (boshqa.length < 3) boshqa = [...boshqa, ...aralash(guruhlar(n, k - 1), r)];
  const matn = (g) => g.map((i) => i + 1).join(",  ");
  return yakun(matn(togri), boshqa.slice(0, 3).map(matn), { hukmlar: joy.map((i) => s.hukm[i]) });
}

/* ---------- mundarija ---------- */
/* Fan va nashr: mundarijadagi har sinf yozuvida fan (yo‘q bo‘lsa "uz") va kod bor. Kod kalitlarda, manzilda va
   savol id da ishlatiladi: "7" – O‘zbekiston tarixi, "j7" – Jahon tarixi. Boshqa nashr qo‘shilsa, unga alohida kod
   (masalan "j7b") va darslik nomi beriladi – eski natijalar adashmaydi. */
const FANLAR = [{ id: "uz", nomi: "O‘zbekiston tarixi" }, { id: "jahon", nomi: "Jahon tarixi" }];
for (const x of SINFLAR) { x.fan ??= "uz"; x.kod ??= (x.fan === "uz" ? "" : x.fan[0]) + x.sinf; }
const sinfTop = (kod) => SINFLAR.find((x) => x.kod === String(kod));
const fanTop = (id) => FANLAR.find((f) => f.id === id);
const fanSinflari = (fan) => SINFLAR.filter((x) => x.fan === fan);
/** savollar/ ichidagi papka: "7" yoki "jahon/7" */
const savolPapka = (x) => (x.fan === "uz" ? "" : `${x.fan}/`) + x.sinf;
/** O‘zbekiston tarixida "7-sinf", boshqa fanda "Jahon tarixi, 7-sinf" */
const sinfYorliq = (kod) => { const x = sinfTop(kod); return x.fan === "uz" ? `${x.sinf}-sinf` : `${fanTop(x.fan).nomi}, ${x.sinf}-sinf`; };
const darslikNomi = (kod) => sinfTop(kod).darslik ?? `${sinfTop(kod).sinf}-sinf darsligi`;
// oxirgi ochilgan sinf: o‘zbekiston tarixida eski "sinf" kaliti saqlanadi
const sinfKaliti = (fan) => (fan === "uz" ? "sinf" : `sinf-${fan}`);
const oxirgiSinf = (fan) => {
  const kod = String(ombor.ol(sinfKaliti(fan), ""));
  return sinfTop(kod)?.fan === fan ? kod : (fanSinflari(fan).find((x) => mavzularOl(x).some((m) => savolSoni(x.kod, m.raqam))) ?? fanSinflari(fan)[0]).kod;
};
let joriyFan = fanTop(ombor.ol("fan")) ? ombor.ol("fan") : "uz";
function fanTanla(fan) { if (fan !== joriyFan) { joriyFan = fan; ombor.yoz("fan", fan); } }
const fanSarlavha = (manzil) => `<header class="sarlavha"><h1 class="yashirin">Tarix testlari</h1>
  <nav class="fanlar" aria-label="Fan">${FANLAR.map((f) => `<a href="#/${manzil(f.id)}" ${f.id === joriyFan ? 'aria-current="page"' : ""}>${f.nomi}</a>`).join("")}</nav></header>`;
const mavzularOl = (sinf) => sinf.boblar.flatMap((b) => b.mavzular);
const savolSoni = (sinf, raqam) => (window.TAYYOR ?? {})[`${sinf}-${raqam}`] ?? 0;

const daraja = (foiz) => (foiz >= 85 ? "yaxshi" : foiz >= 60 ? "orta" : "past");
/** hozir – sinf kodi, "aralash" yoki "daftar" */
const sinfNav = (hozir) => {
  const xato = daftarSoni(joriyFan);
  const havola = (manzil, nomi, belgi = manzil) => `<a href="#/${manzil}" ${belgi === hozir ? 'aria-current="page"' : ""}>${nomi}</a>`;
  return `<nav class="sinflar" aria-label="Bo‘limlar">${fanSinflari(joriyFan).map((x) => havola(x.kod, `${x.sinf}-sinf`)).join("")}${havola(`aralash/${joriyFan}`, "Aralash", "aralash")}${havola(`daftar/${joriyFan}`, `Xatolar${xato ? ` <span class="xato-soni">${xato}</span>` : ""}`, "daftar")}${joriyFan === "uz" && window.SHAJARA_MAVZU ? `<a href="${SHAJARA}" class="tashqi">Shajara ↗</a>` : ""}${/^https?:$/.test(location.protocol) ? `<a href="../" class="tashqi bosh-havola" title="Barcha bo‘limlar: xarita, mavzular, shajara…">← Barcha bo‘limlar</a>` : ""}</nav>`;
};
function navKorsat() {
  const tanlangan = ilova.querySelector(".sinflar [aria-current]");
  tanlangan.parentElement.scrollLeft = tanlangan.offsetLeft - 80;
}

/** sinfN – sinf kodi ("7", "j7") */
function royxatSahifasi(sinfN) {
  const sinf = sinfTop(sinfN);
  const xato = daftarSoni(sinfN), bormi = mavzularOl(sinf).some((m) => savolSoni(sinfN, m.raqam));
  fanTanla(sinf.fan);
  ombor.yoz(sinfKaliti(sinf.fan), sinfN);
  document.title = `${sinf.sinf}-sinf – ${fanTop(sinf.fan).nomi} testlari`;
  ilova.className = "bosh";
  const qator = (m) => {
    const n = savolSoni(sinfN, m.raqam);
    const natija = ombor.ol(`natija:${sinfN}-${m.raqam}`);
    const davom = ombor.ol(`davom:${sinfN}-${m.raqam}`);
    const foiz = natija ? Math.round((natija.eng / natija.jami) * 100) : 0;
    let holat = `<span class="holat">${n} ta test</span>`;
    if (!n) holat = `<span class="holat kutilmoqda">tayyorlanmoqda</span>`;
    else if (davom && davom.son === n && davom.javoblar.length) holat = `<span class="holat davom">davom etish ${davom.javoblar.length}/${n}</span>`;
    else if (natija) holat = `<span class="holat natija ${daraja(foiz)}">${foiz}%</span>`;
    const ichi = `<span class="belgi">${m.belgi}</span><span class="nomi">${xavfsiz(m.nomi)}</span>${holat}`;
    return `<li>${n ? `<a class="mavzu" href="#/${sinfN}/${m.raqam}">${ichi}</a>` : `<span class="mavzu yopiq">${ichi}</span>`}</li>`;
  };
  ilova.innerHTML = `
    ${fanSarlavha(oxirgiSinf)}
    <div class="javon">
      ${sinfNav(sinfN)}
      <section class="varaq" aria-label="${sinf.sinf}-sinf mavzulari">
        <p class="davr">${xavfsiz(sinf.davr)}${bormi ? ` <a href="#/aralash/${sinfN}">Shu sinfdan aralash test</a>` : ""}${xato ? `<a href="#/daftar/${sinfN}">Xatolar: ${xato}</a>` : ""}</p>
        ${sinf.darslik ? `<p class="darslik">${xavfsiz(sinf.darslik)}</p>` : ""}
        ${sinf.boblar.map((b) => `<h2>${xavfsiz(b.nomi)}</h2><ol class="mavzular">${b.mavzular.map(qator).join("")}</ol>`).join("")}
      </section>
    </div>`;
  navKorsat();
}

/* ---------- test ---------- */
/* joriy test: {sinf, m, id, data, holat, kutish, orqaga, sarlavha}
   aralash test va daftarda sinf, m o‘rniga kim[n] = {sinf, m}; xulosa() va qaytish {nomi, amal} – natija sahifasi uchun */
let T = null;

function yuklash(sinf, raqam) {
  const id = `${sinf}-${raqam}`;
  if (SAVOLLAR[id]) return Promise.resolve(SAVOLLAR[id]);
  return new Promise((hal, rad) => {
    const el = document.createElement("script");
    el.src = `savollar/${savolPapka(sinfTop(sinf))}/${raqam}.js?v=${window.VERSIYA ?? ""}`;
    el.onload = () => (SAVOLLAR[id] ? hal(SAVOLLAR[id]) : rad(new Error("bo‘sh fayl")));
    el.onerror = () => rad(new Error("fayl topilmadi"));
    document.head.append(el);
  });
}
/** tartib – ishlanadigan savollar raqami; rejim: "toliq" yoki "xatolar" (bunda natija saqlanmaydi) */
const yangiHolat = (data, tartib, rejim) => ({ son: data.savollar.length, rejim, tartib, urug: Math.floor(Math.random() * 1e9), javoblar: [] });

async function testSahifasi(sinfN, raqam) {
  const m = mavzularOl(sinfTop(sinfN)).find((x) => x.raqam === raqam);
  const id = `${sinfN}-${raqam}`;
  const manzil = location.hash;
  if (!m || !savolSoni(sinfN, raqam)) { location.hash = `#/${sinfN}`; return; }
  document.title = `${m.belgi} ${m.nomi}`;
  let data = null;
  try { data = await yuklash(sinfN, raqam); } catch { /* quyida xabar chiqadi */ }
  if (location.hash !== manzil) return;
  if (!data) { ilova.innerHTML = `<p class="xabar">Savollar yuklanmadi. <a href="#/${sinfN}">Mavzularga qaytish</a></p>`; return; }
  let holat = ombor.ol("davom:" + id);
  if (!holat || holat.son !== data.savollar.length) holat = yangiHolat(data, ketma(data.savollar.length), "toliq");
  T = { sinf: sinfN, m, id, data, holat, kutish: false, orqaga: [sinfN, `${sinfYorliq(sinfN)} mavzulari`], sarlavha: `<b>${m.belgi}</b> ${xavfsiz(m.nomi)}` };
  chiz();
}
const joriySavol = (k) => {
  const n = T.holat.tartib[k], s = T.data.savollar[n];
  return { s, n, ...tayyorla(s, T.holat.urug + n * 7919) };
};
const kimdan = (n) => T.kim?.[n] ?? T; // savolning sinfi va mavzusi
const togriSoni = () => T.holat.javoblar.filter((j, k) => j === joriySavol(k).javob).length;

/** Sulolalar shajarasi sayti (yonma-yon joylanadi); shu mavzuga oid sulolalar ../shajara/malumot/mavzular.js dan */
const SHAJARA = "../shajara/";
const shajaraHavola = () => {
  const s = T?.m && (window.SHAJARA_MAVZU ?? {})[`${T.sinf}-${T.m.raqam}`];
  return s ? `<p class="shajara-havola">Shajarasi: ${s.map(([id, nomi]) => `<a href="${SHAJARA}#/s/${id}">${xavfsiz(nomi)}</a>`).join(", ")}</p>` : "";
};
const bosh = () => `<header class="test-bosh"><a class="orqaga" href="#/${T.orqaga[0]}">${T.orqaga[1]}</a>
  <p class="test-nomi">${T.sarlavha}</p>${shajaraHavola()}</header>`;

const li = (x) => `<li>${xavfsiz(x)}</li>`;
function shart(q, ochiq) {
  if (q.chap) return `<div class="moslik"><ol>${q.chap.map(li).join("")}</ol><ol type="a">${q.ong.map(li).join("")}</ol></div>`;
  if (q.royxat) return `<ol class="royxat">${q.royxat.map(li).join("")}</ol>`;
  if (!q.hukmlar) return "";
  const hukm = ([matn, ok, izoh]) =>
    `<li ${ochiq ? `class="${ok ? "rost" : "yolgon"}"` : ""}>${xavfsiz(matn)}${ochiq && !ok && izoh ? `<small>${xavfsiz(izoh)}</small>` : ""}</li>`;
  return `<ol class="royxat">${q.hukmlar.map(hukm).join("")}</ol>`;
}
function toliqJavob(s) {
  if (s.moslik) return `<ul class="juftlar">${s.moslik.map(([a, b]) => `<li><b>${xavfsiz(a)}</b> – ${xavfsiz(b)}</li>`).join("")}</ul>`;
  if (s.tartib) return `<ol class="juftlar">${s.tartib.map(li).join("")}</ol>`;
  return "";
}
function chiz() {
  const { holat } = T, jami = holat.tartib.length;
  // T.kutish: javob berilgan savol izohi bilan ekranda turibdi
  const k = T.kutish ? holat.javoblar.length - 1 : holat.javoblar.length;
  if (k >= jami) { natijaSahifasi(); return; }
  const q = joriySavol(k), ochiq = T.kutish, tanlov = ochiq ? holat.javoblar[k] : -1, ok = tanlov === q.javob;
  const nuqta = (i) => `<i class="${i < holat.javoblar.length ? (holat.javoblar[i] === joriySavol(i).javob ? "togri" : "xato") : i === k ? "hozir" : ""}"></i>`;
  const variant = (v, i) => `<button type="button" data-i="${i}" ${ochiq ? "disabled" : ""} class="${!ochiq ? "" : i === q.javob ? "togri" : i === tanlov ? "xato" : "xira"}"><span class="harf">${HARF[i]}</span><span>${xavfsiz(v)}</span></button>`;
  ilova.className = "test";
  ilova.innerHTML = `${bosh()}
    <div class="yol" role="progressbar" aria-valuemin="0" aria-valuemax="${jami}" aria-valuenow="${holat.javoblar.length}" aria-label="Bajarilgan savollar">${ketma(jami).map(nuqta).join("")}</div>
    <article class="savol">
      <p class="sanoq">${k + 1}-savol <span>/ ${jami}${holat.rejim === "xatolar" ? " · xatolar ustida ishlash" : ""}</span>${T.kim ? mavzuSatri(T.kim[q.n]) : ""}</p>
      <h2>${xavfsiz(q.s.t)}</h2>
      ${shart(q, ochiq)}
      <div class="variantlar">${q.variantlar.map(variant).join("")}</div>
      <div aria-live="polite">${!ochiq ? "" : `<div class="izoh ${ok ? "togri" : "xato"}">
        <p><b>${ok ? "To‘g‘ri." : `Noto‘g‘ri. Javob: ${HARF[q.javob]}.`}</b> ${xavfsiz(q.s.i)}</p>${toliqJavob(q.s)}
        <p class="manba">${manba(q)}</p></div>
        <button type="button" class="asosiy" id="keyingi">${k + 1 === jami ? "Natijani ko‘rish" : "Keyingi savol"}</button>`}</div>
    </article>`;
  ilova.querySelectorAll(".variantlar button").forEach((b) => b.addEventListener("click", () => javobBer(+b.dataset.i)));
  const tugma = document.getElementById("keyingi");
  if (tugma) {
    tugma.addEventListener("click", keyingi);
    tugma.focus({ preventScroll: true });
    tugma.scrollIntoView({ block: "nearest" });
  } else window.scrollTo(0, 0);
}
// y – darslikdan keyin o‘zgargan me’yorning yangi manbasi
function manba({ s, n }) {
  return s.y ? `Yangilangan: ${xavfsiz(s.y)}. Darslikda mavzu ${s.b}-betda` : `${darslikNomi(kimdan(n).sinf)}, ${s.b}-bet`;
}
function javobBer(i) {
  if (T.kutish) return;
  const { holat, id } = T;
  const q = joriySavol(holat.javoblar.length), { sinf, m } = kimdan(q.n);
  holat.javoblar.push(i);
  T.kutish = true;
  daftarQayd(sinf, m.raqam, q.s, i === q.javob);
  if (holat.rejim === "toliq") {
    const jami = holat.tartib.length, tugadi = holat.javoblar.length === jami;
    ombor.yoz("davom:" + id, tugadi ? null : holat);
    if (tugadi) {
      const eski = ombor.ol("natija:" + id), ball = togriSoni();
      ombor.yoz("natija:" + id, { eng: eski && eski.jami === jami ? Math.max(eski.eng, ball) : ball, jami });
    }
  }
  chiz();
}
function keyingi() { T.kutish = false; chiz(); }
function boshla(tartib, rejim) {
  T.holat = yangiHolat(T.data, tartib, rejim);
  T.kutish = false;
  chiz();
}
const daftarEslatma = `<p class="eslatma">Xato savollar <a href="#/daftar">xatolar daftariga</a> yig‘iladi.</p>`;
function natijaSahifasi() {
  const { holat } = T, jami = holat.tartib.length, ball = togriSoni(), foiz = Math.round((ball / jami) * 100);
  const xatolar = ketma(jami).filter((k) => holat.javoblar[k] !== joriySavol(k).javob);
  const tayyorlar = T.kim ? [] : mavzularOl(sinfTop(T.sinf)).filter((x) => savolSoni(T.sinf, x.raqam));
  const keyin = T.kim ? null : tayyorlar[tayyorlar.findIndex((x) => x.raqam === T.m.raqam) + 1];
  const keyinHavola = (sinfi) => (keyin ? `<a class="${sinfi}" href="#/${T.sinf}/${keyin.raqam}">Keyingi mavzu: ${keyin.belgi}</a>` : "");
  const xulosa = T.xulosa ? T.xulosa() : !xatolar.length ? "bitta ham xato yo‘q" : foiz >= 85 ? "xatolarni ko‘rib chiqsangiz, mavzu tayyor" : foiz >= 60 ? "xatolar ustida ishlab, qayta topshiring" : "avval mavzuni darslikdan qayta o‘qing";
  const qaytish = T.qaytish ?? { nomi: "Testni boshidan ishlash", amal: () => boshla(aralash(ketma(T.data.savollar.length), Math.random), "toliq") };
  const xatoQator = (k) => {
    const q = joriySavol(k);
    const javob = q.s.moslik || q.s.tartib ? toliqJavob(q.s)
      : q.hukmlar ? shart(q, true)
      : `<p><span class="siz">${xavfsiz(q.variantlar[holat.javoblar[k]])}</span> <span class="kerak">${xavfsiz(q.variantlar[q.javob])}</span></p>`;
    return `<li><p class="xato-savol">${xavfsiz(q.s.t)}</p>${javob}<p class="manba">${q.s.y || T.kim ? manba(q) : `${q.s.b}-bet`}</p></li>`;
  };
  ilova.className = "test";
  ilova.innerHTML = `${bosh()}
    <article class="natija-sahifa">
      <p class="ball"><b>${ball}</b> / ${jami}</p>
      <p class="xulosa">${foiz}% – ${xulosa}</p>
      <div class="tugmalar">
        ${xatolar.length ? `<button type="button" class="asosiy" id="xatolar">Xatolarni qayta ishlash (${xatolar.length})</button>` : keyinHavola("asosiy")}
        <button type="button" class="oddiy" id="qayta">${qaytish.nomi}</button>
        ${xatolar.length ? keyinHavola("oddiy") : ""}
      </div>
      ${xatolar.length ? `${daftarEslatma}<h2>Xato javoblar</h2><ol class="xatolar">${xatolar.map(xatoQator).join("")}</ol>` : ""}
    </article>`;
  document.getElementById("xatolar")?.addEventListener("click", () => boshla(xatolar.map((k) => holat.tartib[k]), "xatolar"));
  document.getElementById("qayta").addEventListener("click", qaytish.amal);
  window.scrollTo(0, 0);
}

document.addEventListener("keydown", (e) => {
  if (!T || !ilova.querySelector(".variantlar") || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
  const i = Math.max("1234".indexOf(e.key), "abcd".indexOf(e.key.toLowerCase()));
  if (i >= 0) (T.holat.rejim === "imtihon" ? tanla : javobBer)(i);
});

/* ---------- yo‘naltirish ---------- */
/** Manzil bo‘lagi: fan ("uz", "jahon") yoki sinf kodi ("7", "j7") – {fan, kod}; boshqasi – joriy fan */
const qamrovOl = (t) => (fanTop(t) ? { fan: t, kod: null } : sinfTop(t) ? { fan: sinfTop(t).fan, kod: sinfTop(t).kod } : { fan: joriyFan, kod: null });
function yonalt() {
  clearInterval(T?.soat);
  T = null;
  const q = location.hash.replace(/^#\/?/, "").split("/");
  if (q[0] === "daftar") {
    const test = q.at(-1) === "test";
    if (test) q.pop();
    const { fan, kod } = qamrovOl(q[1]), raqam = kod ? +q[2] || 0 : 0;
    fanTanla(fan);
    if (test) daftarTesti(kod ?? fan, raqam);
    else if (raqam) daftarMavzusi(kod, raqam);
    else { daftarSahifasi(kod ?? fan); window.scrollTo(0, 0); }
    return;
  }
  if (q[0] === "aralash") {
    if (q[1] === "test") { imtihonSahifasi(); return; }
    const { fan, kod } = qamrovOl(q[1]);
    fanTanla(fan);
    aralashSahifasi(kod ?? fan);
    window.scrollTo(0, 0);
    return;
  }
  const { fan, kod } = qamrovOl(q[0]);
  fanTanla(fan);
  if (kod && q[1]) testSahifasi(kod, +q[1]);
  else { royxatSahifasi(kod ?? oxirgiSinf(fan)); window.scrollTo(0, 0); }
}
window.addEventListener("hashchange", yonalt);
yonalt();
