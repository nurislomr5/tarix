/* Aralash test: #/aralash/uz, #/aralash/jahon – fan bo‘yicha sozlash, #/aralash/7, #/aralash/j7 – sinfi tanlangan holda,
   #/aralash/test – testning o‘zi. Qamrov: {fan, sinf: sinf kodi yoki 0 (hamma sinf), bob}.
   Imtihondagidek: tasodifiy savollar, vaqt, javoblar oxirida tekshiriladi. Yordamchilar app.js da.
   Xotira: aralash-holat (joriy yoki oxirgi test, ikkala fan uchun bitta), aralash-sozlama (jahon: aralash-sozlama-jahon),
   aralash-natijalar – mavzuli testlarnikidan alohida. */
"use strict";

const SONLAR = [10, 20, 30, 50];
const SURATLAR = [1, 1.5, 0]; // bir savolga daqiqa; 0 – vaqtsiz
/** Tanlash mumkin bo‘lgan savollar soni; savol kam bo‘lsa – boricha */
const sonlar = (jami) => { const s = SONLAR.filter((x) => x <= jami); return s.length ? s : [jami]; };
let xotirada = null; // brauzer xotirasi yopiq bo‘lsa ham test ishlayversin

/* ---------- qamrov ---------- */
/** Sozlamaga mos tayyor mavzular: [{sinf, m, bob}] */
function qamrovMavzulari({ fan, sinf, bob }) {
  return SINFLAR.filter((x) => (sinf ? x.kod === sinf : x.fan === fan)).flatMap((x) =>
    x.boblar.filter((_, i) => bob === null || i === bob).flatMap((b) =>
      b.mavzular.filter((m) => savolSoni(x.kod, m.raqam)).map((m) => ({ sinf: x.kod, m, bob: b.nomi }))));
}
const qamrovSoni = (q) => qamrovMavzulari(q).reduce((a, x) => a + savolSoni(x.sinf, x.m.raqam), 0);
const qamrovNomi = ({ fan, sinf, bob }) => (!sinf ? (fan === "uz" ? "Hamma sinf" : `${fanTop(fan).nomi}, hamma sinf`)
  : bob === null ? sinfYorliq(sinf) : `${sinfYorliq(sinf)}: ${sinfTop(sinf).boblar[bob].nomi}`);
/** Eski yozuvlarda fan yo‘q va sinf son edi – o‘zbekiston tarixi deb o‘qiladi */
const qamrovTuzat = (q) => ({ ...q, fan: q.fan ?? "uz", sinf: q.sinf ? String(q.sinf) : 0 });
const sozlamaKaliti = (fan) => (fan === "uz" ? "aralash-sozlama" : `aralash-sozlama-${fan}`);
function sozlamaOl(fan) {
  const s = { bob: null, son: 30, surat: 1, ...qamrovTuzat(ombor.ol(sozlamaKaliti(fan), {})), fan };
  if (s.sinf && sinfTop(s.sinf)?.fan !== fan) s.sinf = 0;
  if (!s.sinf || !sinfTop(s.sinf).boblar[s.bob]) s.bob = null;
  if (!SONLAR.includes(s.son)) s.son = 30;
  if (!SURATLAR.includes(s.surat)) s.surat = 1;
  return s;
}

/* ---------- holat ---------- */
/** Saqlangan test; savol fayllari o‘zgargan bo‘lsa – yo‘q */
function aralashHolat() {
  const h = ombor.ol("aralash-holat") ?? xotirada;
  if (h) { h.qamrov = qamrovTuzat(h.qamrov); h.sozlama = qamrovTuzat(h.sozlama); h.savollar = h.savollar.map(([sinf, ...r]) => [String(sinf), ...r]); }
  return h && h.savollar.every(([sinf, raqam, , son]) => savolSoni(sinf, raqam) === son) ? h : null;
}
function aralashSaqla(h) { xotirada = h; ombor.yoz("aralash-holat", h); }
const vaqtOtdi = (h) => h.muddat !== null && Date.now() >= h.muddat;
const soatMatni = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000)), ikki = (x) => String(x).padStart(2, "0");
  return s >= 3600 ? `${Math.floor(s / 3600)}:${ikki(Math.floor(s / 60) % 60)}:${ikki(s % 60)}` : `${ikki(Math.floor(s / 60))}:${ikki(s % 60)}`;
};
const javobSoni = (h) => h.javoblar.filter((j) => j !== null).length;

/** Mavzulardan navbat bilan bittadan savol oladi: bir mavzu ikkinchi marta faqat hammasidan olingach keladi */
async function yangiImtihon(soz) {
  const mavzular = aralash(qamrovMavzulari(soz), Math.random).slice(0, soz.son);
  const toplar = await Promise.all(mavzular.map(async (x) => {
    const { savollar } = await yuklash(x.sinf, x.m.raqam);
    return { x, savollar, navbat: aralash(ketma(savollar.length), Math.random) };
  }));
  const tanlangan = [], olingan = new Set();
  while (tanlangan.length < soz.son && toplar.some((t) => t.navbat.length)) {
    for (const { x, savollar, navbat } of toplar) {
      // 8- va 9-sinfda bir xil savol uchrashi mumkin
      let n = navbat.pop();
      const kalit = (i) => { const { t, s, moslik, tartib, hukm } = savollar[i]; return JSON.stringify(s ? t.toLowerCase() : [moslik, tartib, hukm]); };
      while (n !== undefined && olingan.has(kalit(n))) n = navbat.pop();
      if (n === undefined || tanlangan.length >= soz.son) continue;
      olingan.add(kalit(n));
      tanlangan.push([x.sinf, x.m.raqam, n, savollar.length]);
    }
  }
  const hozir = Date.now(), jami = tanlangan.length;
  aralashSaqla({
    rejim: "imtihon", qamrov: { fan: soz.fan, sinf: soz.sinf, bob: soz.bob }, sozlama: soz, savollar: aralash(tanlangan, Math.random), tartib: ketma(jami),
    urug: Math.floor(Math.random() * 1e9), javoblar: Array(jami).fill(null), hozir: 0,
    boshlandi: hozir, muddat: soz.surat ? hozir + jami * soz.surat * 60000 : null, tugadi: null,
  });
}

/* ---------- sozlash sahifasi ---------- */
/** qamrov – fan yoki sinf kodi */
function aralashSahifasi(qamrov) {
  const fan = sinfTop(qamrov)?.fan ?? qamrov, soz = sozlamaOl(fan);
  if (sinfTop(qamrov) && qamrov !== soz.sinf) Object.assign(soz, { sinf: qamrov, bob: null });
  document.title = `Aralash test – ${fanTop(fan).nomi}`;
  ilova.className = "bosh";
  ilova.innerHTML = `${fanSarlavha((f) => `aralash/${f}`)}
    <div class="javon">${sinfNav("aralash")}
      <section class="varaq aralash" aria-label="Aralash test"><h2>Aralash test</h2>
        <p class="davr">Tasodifiy savollar, imtihondagidek: javoblar test tugagach tekshiriladi.</p>
        <div id="oxirgi"></div><form id="sozlash"></form><div id="tarix"></div>
      </section></div>`;
  navKorsat();

  const h = aralashHolat(), tugagan = h && (h.tugadi || vaqtOtdi(h));
  if (h) document.getElementById("oxirgi").innerHTML = `<p class="oxirgi"><span>${tugagan ? "Oxirgi test" : "Tugallanmagan test"}: <b>${h.qamrov.fan !== fan && h.qamrov.sinf && h.qamrov.fan === "uz" ? "O‘zbekiston tarixi, " : ""}${xavfsiz(qamrovNomi(h.qamrov))}</b>,
    ${tugagan ? `${h.savollar.length} ta savol` : `${javobSoni(h)} / ${h.savollar.length} javob berilgan${h.muddat ? `, ${soatMatni(h.muddat - Date.now())} qoldi` : ""}`}</span>
    <a class="oddiy" href="#/aralash/test">${tugagan ? "Natijani ko‘rish" : "Davom etish"}</a></p>`;

  const forma = document.getElementById("sozlash");
  const chip = (nom, qiymat, matn, tanlangan) => `<label class="chip"><input type="radio" name="${nom}" value="${qiymat}" ${tanlangan ? "checked" : ""}><span>${matn}</span></label>`;
  if (!qamrovSoni({ fan, sinf: 0, bob: null })) {
    forma.innerHTML = `<p class="eslatma">${fanTop(fan).nomi} bo‘yicha savollar hali tayyorlanmoqda.</p>`;
    return;
  }
  const chizForma = (fokus) => {
    const jami = qamrovSoni(soz);
    if (!sonlar(jami).includes(soz.son)) soz.son = sonlar(jami).at(-1);
    forma.innerHTML = `
      <fieldset><legend>Qayerdan</legend><div class="chiplar">${chip("sinf", "", "Hamma sinf", !soz.sinf)}${fanSinflari(fan).filter((x) => qamrovSoni({ fan, sinf: x.kod, bob: null })).map((x) => chip("sinf", x.kod, `${x.sinf}-sinf`, soz.sinf === x.kod)).join("")}</div>
        ${soz.sinf ? `<label class="bob-tanlov"><span>Davr</span><select name="bob"><option value="">Butun ${sinfTop(soz.sinf).sinf}-sinf</option>${sinfTop(soz.sinf).boblar.map((b, i) => `<option value="${i}" ${soz.bob === i ? "selected" : ""}>${xavfsiz(b.nomi)}</option>`).join("")}</select></label>` : ""}
        <p class="eslatma">${jami} ta savol ichidan tanlanadi.</p></fieldset>
      <fieldset><legend>Savollar soni</legend><div class="chiplar">${sonlar(jami).map((x) => chip("son", x, x, soz.son === x)).join("")}</div></fieldset>
      <fieldset><legend>Vaqt</legend><div class="chiplar">${SURATLAR.map((x) => chip("surat", x, x ? `${soz.son * x} daqiqa` : "Vaqtsiz", soz.surat === x)).join("")}</div>
        ${soz.surat ? `<p class="eslatma">Vaqt sahifa yopilganda ham yuradi.</p>` : ""}</fieldset>
      <button class="asosiy" type="submit">Testni boshlash</button>
      ${h && !tugagan ? `<p class="eslatma">Yangi test boshlansa, tugallanmagani o‘chadi.</p>` : ""}<p class="eslatma" id="forma-xabar" role="status"></p>`;
    if (fokus) forma.querySelector(fokus)?.focus({ preventScroll: true });
  };
  forma.addEventListener("change", ({ target: { name, value } }) => {
    if (name === "sinf") Object.assign(soz, { sinf: value || 0, bob: null });
    else if (name === "bob") soz.bob = value === "" ? null : +value;
    else soz[name] = +value;
    chizForma(name === "bob" ? "select" : `[name="${name}"]:checked`);
  });
  forma.addEventListener("submit", async (e) => {
    e.preventDefault();
    const tugma = forma.querySelector(".asosiy");
    tugma.disabled = true;
    tugma.textContent = "Savollar yuklanmoqda…";
    const manzil = location.hash;
    ombor.yoz(sozlamaKaliti(fan), soz);
    try {
      await yangiImtihon(soz);
      if (location.hash === manzil) location.hash = "#/aralash/test";
    } catch {
      tugma.disabled = false;
      tugma.textContent = "Testni boshlash";
      document.getElementById("forma-xabar").textContent = "Savollar yuklanmadi. Internetni tekshirib, qayta urinib ko‘ring.";
    }
  });
  chizForma();

  const natijalar = ombor.ol("aralash-natijalar", []);
  if (natijalar.length) document.getElementById("tarix").innerHTML = `<h2>Oxirgi natijalar</h2><ol class="mavzular">${natijalar.map((n) => {
    const foiz = Math.round((n.ball / n.jami) * 100), d = new Date(n.sana);
    return `<li><span class="natija-qator"><span>${xavfsiz(n.nomi)}<small>${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()} · ${soatMatni(n.ms)}</small></span>
      <span class="holat natija ${daraja(foiz)}">${n.ball} / ${n.jami}</span></span></li>`;
  }).join("")}</ol>`;
}

/* ---------- test ---------- */
async function imtihonSahifasi() {
  const h = aralashHolat(), manzil = location.hash;
  if (!h) { location.hash = `#/aralash/${joriyFan}`; return; }
  fanTanla(h.qamrov.fan);
  document.title = "Aralash test";
  try { await Promise.all(h.savollar.map(([sinf, raqam]) => yuklash(sinf, raqam))); }
  catch {
    if (location.hash === manzil) ilova.innerHTML = `<p class="xabar">Savollar yuklanmadi. <a href="#/aralash/${h.qamrov.fan}">Aralash testga qaytish</a></p>`;
    return;
  }
  if (location.hash !== manzil) return;
  const kim = h.savollar.map(([sinf, raqam]) => qamrovMavzulari({ sinf, bob: null }).find((x) => x.m.raqam === raqam));
  if (kim.some((x) => !x)) { location.hash = `#/aralash/${h.qamrov.fan}`; return; }
  T = { kim, data: { savollar: h.savollar.map(([sinf, raqam, n]) => SAVOLLAR[`${sinf}-${raqam}`].savollar[n]) }, imtihon: h, holat: h, kutish: false,
    orqaga: [`aralash/${h.qamrov.fan}`, "Aralash test"], sarlavha: xavfsiz(qamrovNomi(h.qamrov)), xulosa: () => "xatolar ustida ishlash", qaytish: { nomi: "Test natijasiga qaytish", amal: imtihonNatijasi } };
  if (h.tugadi) imtihonNatijasi();
  else if (vaqtOtdi(h)) yakunla();
  else {
    if (h.muddat) T.soat = setInterval(soatYur, 500);
    imtihonChiz();
  }
}
function soatYur() {
  const h = T?.imtihon, el = document.getElementById("soat");
  if (!h || h.tugadi) return;
  if (vaqtOtdi(h)) { yakunla(); return; }
  if (!el) return;
  el.textContent = soatMatni(h.muddat - Date.now());
  el.classList.toggle("oz", h.muddat - Date.now() < 60000);
}
const mavzuSatri = ({ sinf, m }) => `<span class="mavzu-satri">${sinfTop(sinf).sinf}-sinf, ${m.belgi}: ${xavfsiz(m.nomi)}</span>`;
const raqamHolati = (h, i) => `${h.javoblar[i] !== null ? "bor" : ""} ${i === h.hozir ? "hozir" : ""}`;
const raqamNomi = (h, i) => `${i + 1}-savol, ${h.javoblar[i] !== null ? "javob berilgan" : "javobsiz"}`;

function imtihonChiz(fokus) {
  const { holat: h } = T, jami = h.tartib.length, k = h.hozir, q = joriySavol(k);
  ilova.className = "test";
  ilova.innerHTML = `${bosh()}
    <div class="imtihon-yol"><span id="sanoq"></span>${h.muddat ? `<span class="soat" id="soat" role="timer"></span>` : ""}</div>
    <article class="savol">
      <p class="sanoq">${k + 1}-savol <span>/ ${jami}</span>${mavzuSatri(T.kim[h.tartib[k]])}</p>
      <h2>${xavfsiz(q.s.t)}</h2>
      ${shart(q, false)}
      <div class="variantlar">${q.variantlar.map((v, i) => `<button type="button" data-i="${i}" aria-pressed="${h.javoblar[k] === i}"><span class="harf">${HARF[i]}</span><span>${xavfsiz(v)}</span></button>`).join("")}</div>
      <div class="yurish"><button type="button" class="oddiy" id="oldingi" ${k ? "" : "disabled"}>Oldingi</button>
        ${k + 1 < jami ? `<button type="button" class="asosiy" id="navbatdagi">Keyingi</button>` : `<button type="button" class="asosiy yakun">Testni yakunlash</button>`}</div>
    </article>
    <nav class="raqamlar" aria-label="Savollar">${ketma(jami).map((i) => `<button type="button" data-k="${i}" class="${raqamHolati(h, i)}" aria-label="${raqamNomi(h, i)}" ${i === k ? 'aria-current="true"' : ""}>${i + 1}</button>`).join("")}</nav>
    <div id="yakunlash">${k + 1 < jami ? `<button type="button" class="oddiy yakun">Testni yakunlash</button>` : ""}</div>`;
  sanoqYangila();
  soatYur();
  ilova.querySelectorAll(".variantlar button").forEach((b) => b.addEventListener("click", () => tanla(+b.dataset.i)));
  ilova.querySelectorAll(".raqamlar button").forEach((b) => b.addEventListener("click", () => ot(+b.dataset.k, `.raqamlar [data-k="${b.dataset.k}"]`)));
  document.getElementById("oldingi").addEventListener("click", () => ot(k - 1, "#oldingi"));
  document.getElementById("navbatdagi")?.addEventListener("click", () => ot(k + 1, "#navbatdagi, .savol .yakun"));
  ilova.querySelectorAll(".yakun").forEach((b) => b.addEventListener("click", yakunSora));
  if (fokus) ilova.querySelector(fokus)?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function sanoqYangila() {
  const h = T.holat;
  document.getElementById("sanoq").textContent = `${javobSoni(h)} / ${h.tartib.length} javob berildi`;
}
/** Javob belgilanadi; qayta bosilsa bekor bo‘ladi. Sahifa qayta chizilmaydi – fokus va joy saqlanadi */
function tanla(i) {
  const h = T.holat, k = h.hozir;
  if (vaqtOtdi(h)) { yakunla(); return; }
  h.javoblar[k] = h.javoblar[k] === i ? null : i;
  aralashSaqla(h);
  ilova.querySelectorAll(".variantlar button").forEach((b, n) => b.setAttribute("aria-pressed", String(h.javoblar[k] === n)));
  const r = ilova.querySelector(`.raqamlar [data-k="${k}"]`);
  r.className = raqamHolati(h, k);
  r.setAttribute("aria-label", raqamNomi(h, k));
  sanoqYangila();
  if (document.getElementById("baribir")) yakunSora();
}
function ot(k, fokus) {
  const h = T.holat;
  if (k < 0 || k >= h.tartib.length) return;
  h.hozir = k;
  aralashSaqla(h);
  imtihonChiz(fokus);
}
function yakunSora() {
  const h = T.holat, yoq = h.javoblar.indexOf(null), soni = h.javoblar.length - javobSoni(h);
  if (!soni) { yakunla(); return; }
  const joy = document.getElementById("yakunlash");
  joy.innerHTML = `<div class="sorov" role="alert"><p>${soni} ta savol javobsiz qoldi.</p>
    <div class="tugmalar"><button type="button" class="asosiy" id="javobsiz">Javobsiz savolga o‘tish</button><button type="button" class="oddiy" id="baribir">Baribir yakunlash</button></div></div>`;
  document.getElementById("javobsiz").addEventListener("click", () => ot(yoq, `.raqamlar [data-k="${yoq}"]`));
  document.getElementById("baribir").addEventListener("click", yakunla);
  joy.scrollIntoView({ block: "nearest" });
}
function yakunla() {
  const h = T.imtihon;
  clearInterval(T.soat);
  T.holat = h;
  if (!h.tugadi) {
    h.tugadi = h.muddat ? Math.min(Date.now(), h.muddat) : Date.now();
    aralashSaqla(h);
    const yangi = { sana: h.tugadi, nomi: qamrovNomi(h.qamrov), ball: togriSoni(), jami: h.tartib.length, ms: h.tugadi - h.boshlandi };
    ketma(h.tartib.length).filter((k) => h.javoblar[k] !== null).forEach((k) => { // javobsiz savol xato hisoblanmaydi
      const q = joriySavol(k), { sinf, m } = kimdan(q.n);
      daftarQayd(sinf, m.raqam, q.s, h.javoblar[k] === q.javob);
    });
    ombor.yoz("aralash-natijalar", [yangi, ...ombor.ol("aralash-natijalar", [])].slice(0, 5));
  }
  imtihonNatijasi();
}

/* ---------- natija ---------- */
function imtihonNatijasi() {
  T.holat = T.imtihon;
  T.kutish = false;
  const h = T.holat, jami = h.tartib.length, ball = togriSoni(), foiz = Math.round((ball / jami) * 100);
  const xatolar = ketma(jami).filter((k) => h.javoblar[k] !== joriySavol(k).javob);
  const javobsiz = jami - javobSoni(h);
  // hamma sinfda – sinflar, bir sinfda – davrlar, bir davrda – mavzular kesimida
  const bolim = ({ sinf, m, bob }) => (!h.qamrov.sinf ? `${sinfTop(sinf).sinf}-sinf` : h.qamrov.bob === null ? bob : `${m.belgi} ${m.nomi}`);
  const kesim = new Map();
  const tartibda = qamrovMavzulari(h.qamrov).map(bolim);
  for (const nomi of tartibda) kesim.set(nomi, [0, 0]);
  ketma(jami).forEach((k) => { const x = kesim.get(bolim(T.kim[h.tartib[k]])); x[1]++; if (h.javoblar[k] === joriySavol(k).javob) x[0]++; });
  const kesimQator = ([nomi, [t, n]]) => `<li><span class="natija-qator"><span>${xavfsiz(nomi)}</span><span class="holat natija ${daraja((t / n) * 100)}">${t} / ${n}</span></span></li>`;
  const xatoQator = (k) => {
    const q = joriySavol(k), x = T.kim[q.n], siz = h.javoblar[k];
    const javob = q.s.moslik || q.s.tartib ? toliqJavob(q.s) : q.hukmlar ? shart(q, true)
      : `<p>${siz === null ? "" : `<span class="siz">${xavfsiz(q.variantlar[siz])}</span> `}<span class="kerak">${xavfsiz(q.variantlar[q.javob])}</span></p>`;
    return `<li><p class="xato-savol">${xavfsiz(q.s.t)}${siz === null ? ` <span class="javobsiz">javobsiz</span>` : ""}</p>${javob}${q.hukmlar ? "" : `<p>${xavfsiz(q.s.i)}</p>`}
      <p class="manba"><a href="#/${x.sinf}/${x.m.raqam}">${sinfTop(x.sinf).sinf}-sinf, ${x.m.belgi}</a> · ${q.s.y ? manba(q) : `${q.s.b}-bet`}</p></li>`;
  };
  ilova.className = "test";
  ilova.innerHTML = `${bosh()}
    <article class="natija-sahifa">
      <p class="ball"><b>${ball}</b> / ${jami}</p>
      <p class="xulosa">${foiz}% · ${h.muddat && h.tugadi >= h.muddat ? "vaqt tugadi" : `${soatMatni(h.tugadi - h.boshlandi)} sarflandi`}${javobsiz ? ` · ${javobsiz} ta javobsiz` : ""}</p>
      <div class="tugmalar">
        ${xatolar.length ? `<button type="button" class="asosiy" id="xatolar">Xatolarni qayta ishlash (${xatolar.length})</button>` : ""}
        <button type="button" class="${xatolar.length ? "oddiy" : "asosiy"}" id="yana">Shunday yana bir test</button>
        <a class="oddiy" href="#/aralash/${h.qamrov.fan}">Boshqa test</a>
      </div>
      <p class="eslatma" id="yana-xabar" role="status"></p>
      <h2>Bo‘limlar bo‘yicha</h2><ol class="mavzular">${[...kesim].filter(([, [, n]]) => n).map(kesimQator).join("")}</ol>
      ${xatolar.length ? `${daftarEslatma}<h2>Xato va javobsiz savollar</h2><ol class="xatolar">${xatolar.map(xatoQator).join("")}</ol>` : ""}
    </article>`;
  document.getElementById("xatolar")?.addEventListener("click", () => boshla(xatolar.map((k) => h.tartib[k]), "xatolar"));
  document.getElementById("yana").addEventListener("click", async (e) => {
    e.target.disabled = true;
    const manzil = location.hash;
    try { await yangiImtihon(h.sozlama); if (location.hash === manzil) yonalt(); }
    catch { e.target.disabled = false; document.getElementById("yana-xabar").textContent = "Savollar yuklanmadi. Internetni tekshirib, qayta urinib ko‘ring."; }
  });
  window.scrollTo(0, 0);
}

document.addEventListener("keydown", (e) => {
  if (T?.holat?.rejim !== "imtihon" || T.holat.tugadi || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "ArrowRight") ot(T.holat.hozir + 1);
  else if (e.key === "ArrowLeft") ot(T.holat.hozir - 1);
});
