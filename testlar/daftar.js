/* Xatolar daftari: mavzuli va aralash testda xato qilingan savollar, fan bo‘yicha.
   #/daftar/uz, #/daftar/jahon – fan; #/daftar/7, #/daftar/j7 – sinf; #/daftar/j7/5 – mavzu; oxirida /test bo‘lsa – qayta ishlash.
   Xotira: daftar = { "7-5" | "j7-5": { <savol id>: [necha marta xato, oxirgi vaqti] } }. Savol id bilan saqlanadi, tartib raqami bilan emas. */
"use strict";

const BIR_MARTA = 30; // bir o‘tirishda ishlanadigan savollar
let daftarXotira = {}; // brauzer xotirasi yopiq bo‘lsa ham daftar ishlayversin

const daftarOl = () => ombor.ol("daftar") ?? daftarXotira;
function daftarSaqla(d) { daftarXotira = d; ombor.yoz("daftar", d); }
/** Xato javob – daftarga, to‘g‘ri javob – daftardan. sinf – sinf kodi ("7", "j7") */
function daftarQayd(sinf, raqam, s, ok) {
  const d = daftarOl(), kalit = `${sinf}-${raqam}`, m = d[kalit] ?? {};
  if (!s.id || (ok && !m[s.id])) return;
  if (ok) delete m[s.id];
  else m[s.id] = [(m[s.id]?.[0] ?? 0) + 1, Date.now()];
  if (Object.keys(m).length) d[kalit] = m;
  else delete d[kalit];
  daftarSaqla(d);
}
/** Xatosi bor mavzular, darslik tartibida. qamrov – fan ("uz", "jahon") yoki sinf kodi */
function daftarMavzulari(qamrov, raqam) {
  const d = daftarOl();
  return SINFLAR.filter((x) => x.fan === qamrov || x.kod === qamrov).flatMap((x) =>
    mavzularOl(x).filter((m) => (!raqam || m.raqam === raqam) && savolSoni(x.kod, m.raqam))
      .map((m) => ({ sinf: x.kod, m, xatolar: d[`${x.kod}-${m.raqam}`] ?? {} }))).map((x) => ({ ...x, soni: Object.keys(x.xatolar).length })).filter((x) => x.soni);
}
const daftarSoni = (qamrov, raqam) => daftarMavzulari(qamrov, raqam).reduce((a, x) => a + x.soni, 0);
/** Mavzuning xato savollari: [{s, sinf, m, marta, vaqt}]. Bazadan olib tashlangan savol daftardan ham o‘chadi */
async function daftarSavollari({ sinf, m, xatolar }) {
  const { savollar } = await yuklash(sinf, m.raqam);
  const topilgan = Object.entries(xatolar).map(([id, [marta, vaqt]]) => ({ id, s: savollar.find((s) => s.id === id), sinf, m, marta, vaqt }));
  for (const x of topilgan) if (!x.s) daftarQayd(sinf, m.raqam, { id: x.id }, true);
  return topilgan.filter((x) => x.s);
}
const ishlashHavola = (manzil, soni, sinfi) =>
  `<a class="${sinfi}" href="#/${manzil}/test">${soni > BIR_MARTA ? `Eng eski ${BIR_MARTA} tasini ishlash` : `Qayta ishlash (${soni})`}</a>`;

/* ---------- ro‘yxat ---------- */
function daftarQobigi(ichi) {
  document.title = `Xatolar daftari – ${fanTop(joriyFan).nomi}`;
  ilova.className = "bosh";
  ilova.innerHTML = `${fanSarlavha((f) => `daftar/${f}`)}
    <div class="javon">${sinfNav("daftar")}<section class="varaq daftar" aria-label="Xatolar daftari"><h2>Xatolar daftari</h2>${ichi}</section></div>`;
  navKorsat();
}
/** qamrov – fan yoki sinf kodi */
function daftarSahifasi(qamrov) {
  const sinf = sinfTop(qamrov), mavzular = daftarMavzulari(qamrov), jami = daftarSoni(qamrov);
  const hamma = sinf ? ` <a href="#/daftar/${sinf.fan}">Hamma sinf</a>` : "";
  if (!jami) {
    daftarQobigi(`<p class="davr">${sinf ? `${sinf.sinf}-sinfdan xato yo‘q.` : "Hozircha xato yo‘q."}${hamma}</p>
      <p>Testlarda xato javob berilgan savollar shu yerga yig‘iladi. To‘g‘ri javob berilgan savol daftardan chiqadi.</p>`);
    return;
  }
  const qator = (x) => `<li><a class="mavzu" href="#/daftar/${x.sinf}/${x.m.raqam}"><span class="belgi">${x.m.belgi}</span><span class="nomi">${xavfsiz(x.m.nomi)}</span><span class="holat xato-soni">${x.soni} ta xato</span></a></li>`;
  const sinflar = [...new Set(mavzular.map((x) => x.sinf))];
  daftarQobigi(`<p class="davr">${sinf ? `${sinf.sinf}-sinf: ` : ""}${jami} ta savol. To‘g‘ri javob berilgan savol daftardan chiqadi.${hamma}</p>
    <p class="daftar-tugma">${ishlashHavola(`daftar/${qamrov}`, jami, "asosiy")}</p>
    ${sinflar.map((n) => `<div class="daftar-sinf"><h2>${sinfTop(n).sinf}-sinf</h2>${sinflar.length > 1 ? ishlashHavola(`daftar/${n}`, daftarSoni(n), "oddiy") : ""}</div>
      <ol class="mavzular">${mavzular.filter((x) => x.sinf === n).map(qator).join("")}</ol>`).join("")}`);
}
async function daftarMavzusi(kod, raqam) {
  const manzil = location.hash, [x] = daftarMavzulari(kod, raqam), orqa = `#/daftar/${sinfTop(kod).fan}`;
  if (!x) { location.hash = orqa; return; }
  let savollar = null;
  try { savollar = await daftarSavollari(x); } catch { /* quyida xabar chiqadi */ }
  if (location.hash !== manzil) return;
  if (savollar && !savollar.length) { location.hash = orqa; return; }
  // javob ko‘rinmaydi: tartib va hukm bandlari alifbo bo‘yicha, moslikning faqat chap tomoni
  const bandlar = (s) => (s.moslik ? s.moslik.map((p) => p[0]) : s.tartib ?? s.hukm?.map((h) => h[0]) ?? []);
  const tafsil = (s) => { const b = [...bandlar(s)].sort(); return b.length ? `<small>${b.map(xavfsiz).join(" · ")}</small>` : ""; };
  daftarQobigi(`<p class="davr"><a class="orqaga" href="${orqa}">Hamma xatolar</a></p>
    <p class="test-nomi">${sinfTop(kod).sinf}-sinf, <b>${x.m.belgi}</b> ${xavfsiz(x.m.nomi)}</p>
    ${!savollar ? `<p class="xabar">Savollar yuklanmadi. Internetni tekshirib, sahifani yangilang.</p>` : `
    <p class="daftar-tugma">${ishlashHavola(`daftar/${x.sinf}/${x.m.raqam}`, savollar.length, "asosiy")} <a class="oddiy" href="#/${x.sinf}/${x.m.raqam}">Mavzu testi</a></p>
    <ol class="daftar-savollar">${savollar.sort((a, b) => b.vaqt - a.vaqt).map(({ s, marta }) => `<li>${xavfsiz(s.t)}${tafsil(s)}<span class="marta">${marta} marta xato</span></li>`).join("")}</ol>`}`);
}

/* ---------- qayta ishlash ---------- */
/** qamrov – fan yoki sinf kodi; raqam bo‘lsa – shu sinfning bitta mavzusi */
async function daftarTesti(qamrov, raqam) {
  const manzil = location.hash, sinf = sinfTop(qamrov), orqa = `daftar/${sinf && !raqam ? sinf.kod : sinf?.fan ?? qamrov}`;
  // eng eskilari; fayllar faqat shu savollarning mavzulari uchun yuklanadi
  const eski = daftarMavzulari(qamrov, raqam).flatMap((x) => Object.entries(x.xatolar).map(([id, q]) => ({ x, id, q })))
    .sort((a, b) => a.q[1] - b.q[1]).slice(0, BIR_MARTA);
  const guruh = new Map();
  for (const { x, id, q } of eski) {
    const k = `${x.sinf}-${x.m.raqam}`;
    if (!guruh.has(k)) guruh.set(k, { sinf: x.sinf, m: x.m, xatolar: {} });
    guruh.get(k).xatolar[id] = q;
  }
  let savollar;
  try { savollar = (await Promise.all([...guruh.values()].map(daftarSavollari))).flat(); }
  catch {
    if (location.hash === manzil) ilova.innerHTML = `<p class="xabar">Savollar yuklanmadi. <a href="#/${orqa}">Daftarga qaytish</a></p>`;
    return;
  }
  if (location.hash !== manzil) return;
  if (!savollar.length) { location.hash = `#/${orqa}`; return; }
  document.title = "Xatolar daftari";
  const data = { savollar: savollar.map((x) => x.s) };
  const nomi = raqam ? "Mavzu xatolari" : sinf ? `${sinfYorliq(sinf.kod)} xatolari` : `${fanTop(qamrov).nomi}: hamma xatolar`;
  T = {
    kim: savollar, data, daftar: true, kutish: false,
    holat: yangiHolat(data, aralash(ketma(savollar.length), Math.random), "daftar"),
    orqaga: [orqa, "Xatolar daftari"], sarlavha: xavfsiz(nomi),
    xulosa: () => { const n = daftarSoni(qamrov, raqam); return n ? `bu bo‘limda yana ${n} ta xato qoldi` : "bu bo‘limda xato qolmadi"; },
    get qaytish() {
      return daftarSoni(qamrov, raqam) > togrilanmagan() ? { nomi: "Keyingi xatolar", amal: yonalt } : { nomi: "Daftarga qaytish", amal: () => { location.hash = `#/${orqa}`; } };
    },
  };
  chiz();
}
/** Hozir ishlangan savollardan daftarda qolganlari */
const togrilanmagan = () => T.kim.filter(({ sinf, m, s }) => daftarOl()[`${sinf}-${m.raqam}`]?.[s.id]).length;
