/* Sulolalar shajarasi – asosiy qism: ma'lumot yuklash, yo'naltirish, bosh sahifa, qidiruv, kartochka. */
(() => {
  const S = {}; // id -> tayyorlangan sulola
  const ilova = document.getElementById("ilova");
  const kartEl = document.getElementById("kartochka");

  const DAVRLAR = [
    { id: "qadimgi", nomi: "Qadimgi davr", izoh: "6-sinf" },
    { id: "ilk-orta", nomi: "Ilk o‘rta asrlar", izoh: "V–XII asrlar, 7-sinf" },
    { id: "mogul", nomi: "Mo‘g‘ullar davri", izoh: "XIII–XIV asrlar, 7-sinf" },
    { id: "temuriy", nomi: "Amir Temur va temuriylar", izoh: "XIV–XVI asrlar, 7–8-sinf" },
    { id: "xonliklar", nomi: "Xonliklar davri", izoh: "XVI–XIX asrlar, 8–10-sinf" },
    { id: "mustamlaka", nomi: "Mustamlaka davri va XX asr", izoh: "10–11-sinf" },
  ];
  // Rejadagi, hali tayyor bo'lmagan sulolalar (bosh sahifada xira ko'rinadi)
  const REJA = [
    ["ahamoniylar", "Ahamoniylar", "qadimgi", -550], ["salavkiylar", "Aleksandr va salavkiylar", "qadimgi", -336],
    ["yunon-baqtriya", "Yunon-Baqtriya", "qadimgi", -250], ["kushonlar", "Kushonlar", "qadimgi", 1],
    ["turk-xoqonligi", "Turk xoqonligi (Ashina)", "ilk-orta", 552],
    ["xalifalik", "Arab xalifaligi", "ilk-orta", 632], ["tohiriylar", "Tohiriylar va safforiylar", "ilk-orta", 821],
    ["gaznaviylar", "G‘aznaviylar", "ilk-orta", 962],
    ["xorazmshohlar", "Xorazmshohlar (anushteginiylar)", "ilk-orta", 1097], ["chingiziylar", "Chingiziylar", "mogul", 1206],
    ["chigatoy-ulusi", "Chig‘atoy ulusi", "mogul", 1224], ["shayboniylar", "Shayboniylar", "xonliklar", 1500],
    ["boburiylar", "Boburiylar", "xonliklar", 1526], ["arabshohiylar", "Xiva: arabshohiylar", "xonliklar", 1511],
    ["ashtarxoniylar", "Ashtarxoniylar", "xonliklar", 1601], ["minglar", "Qo‘qon: minglar", "xonliklar", 1709],
    ["mangitlar", "Buxoro: mang‘itlar", "xonliklar", 1756], ["qongirotlar", "Xiva: qo‘ng‘irotlar", "xonliklar", 1770],
    ["rahbarlar", "Rahbarlar (general-gubernatorlar, O‘zSSR, Prezidentlar)", "mustamlaka", 1867],
  ];

  // ---------- yordamchilar ----------
  const h = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const yil = (y) => (y === undefined || y === null ? "?" : y < 0 ? `mil. avv. ${-y}` : String(y));
  const oraliq = (a, b) => {
    if (a === undefined && b === undefined) return "";
    if (a === b) return yil(a);
    if (a < 0 && b < 0) return `mil. avv. ${-a}–${-b}`;
    return `${yil(a)}–${yil(b)}`;
  };
  const taxtYil = (x) => (x.hozir ? `${yil(x.yildan)}–hozirgacha` : oraliq(x.yildan, x.yilgacha));
  const umr = (p) => (p.tug === undefined && p.vaf === undefined ? "" : p.tug === undefined ? `v. ${yil(p.vaf)}` : oraliq(p.tug, p.vaf));
  const norm = (s) =>
    String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[‘’ʻʼ`'´]/g, "").replace(/\s+/g, " ").trim();
  const saqla = (k, v) => { try { localStorage.setItem("shajara:" + k, JSON.stringify(v)); } catch {} };
  const oqi = (k, std) => { try { const v = localStorage.getItem("shajara:" + k); return v ? JSON.parse(v) : std; } catch { return std; } };
  const tashqiBelgi = (manba) => (manba ? `<sup class="yulduz-izoh" title="Darslikda yo‘q. Manba: ${h(manba)}">*</sup>` : "");
  const betMatn = (b) => {
    const bet = Array.isArray(b.bet) ? b.bet : [b.bet];
    return `${b.sinf}-sinf, ${bet.join(", ")}-bet${bet.length > 1 ? "lar" : ""}`;
  };

  // ---------- ma'lumot ----------
  function tayyorla(s) {
    s.map = new Map(s.shaxslar.map((p) => [p.id, p]));
    s.taxtlar.forEach((t, i) => { t.rang = i % 5; });
    s.taxtMap = new Map(s.taxtlar.map((t) => [t.id, t]));
    for (const p of s.shaxslar) for (const x of p.taxt || []) if (x.hozir) x.yilgacha = new Date().getFullYear();
    for (const p of s.shaxslar) { p.farzand = []; p.juftlar = new Set(p.juft || []); p.hukmdor = !!p.taxt?.length; p.sulola = s.id; }
    for (const p of s.shaxslar) {
      if (p.ota && s.map.has(p.ota)) s.map.get(p.ota).farzand.push(p.id);
      else if (p.ona && s.map.has(p.ona)) s.map.get(p.ona).farzand.push(p.id);
      for (const j of p.juft || []) s.map.get(j)?.juftlar.add(p.id);
      if (p.ona && s.map.has(p.ona) && p.ota && s.map.has(p.ota)) s.map.get(p.ona).onaFarzand = [...(s.map.get(p.ona).onaFarzand || []), p.id];
    }
    // har taxtda taxtga chiqish tartibi
    for (const t of s.taxtlar) {
      const qator = [];
      s.shaxslar.forEach((p, i) => (p.taxt || []).forEach((x) => x.t === t.id && qator.push({ x, i })));
      qator.sort((a, b) => a.x.yildan - b.x.yildan || a.i - b.i);
      qator.forEach((q, n) => { q.x.tartib = n + 1; });
      t.soni = qator.length;
    }
    return s;
  }
  window.sulola = (s) => { S[s.id] = tayyorla(s); };
  // bitta HTML faylda ma'lumot ilovadan oldin joylanadi va shu ro'yxatga yig'iladi
  for (const s of window.__SULOLALAR || []) window.sulola(s);

  const yuklash = () =>
    Promise.all(
      (window.SULOLALAR || []).filter((r) => !S[r.id]).map(
        (r) =>
          new Promise((ok) => {
            const el = document.createElement("script");
            el.src = `malumot/${r.id}.js`;
            el.onload = ok;
            el.onerror = () => { console.error("yuklanmadi:", r.id); ok(); };
            document.head.append(el);
          }),
      ),
    );

  // ---------- kartochka ----------
  let kartYopilsa = null;
  function kartochka(sid, pid, { yopilsa } = {}) {
    const s = S[sid];
    const p = s?.map.get(pid);
    if (!p) { kartYop(); return; }
    kartYopilsa = yopilsa || null;
    const link = (id) => {
      const x = s.map.get(id);
      return x ? `<a href="#/s/${sid}/${id}">${h(x.ism)}</a>` : "";
    };
    const t = p.tashqi || {};
    const farzandlar = [...p.farzand, ...(p.onaFarzand || [])].filter((v, i, a) => a.indexOf(v) === i);
    const qarindosh = [
      p.ota && ["Otasi", link(p.ota) + tashqiBelgi(t.ota)],
      p.ona && ["Onasi", link(p.ona) + tashqiBelgi(t.ona)],
      p.juftlar.size && [p.ayol ? "Turmush o‘rtog‘i" : "Xotini", [...p.juftlar].map(link).join(", ") + tashqiBelgi(t.juft)],
      farzandlar.length && ["Farzandlari", farzandlar.map(link).join(", ")],
    ].filter(Boolean);
    const aka = p.ota ? s.map.get(p.ota)?.farzand.filter((x) => x !== p.id) : [];
    if (aka?.length) qarindosh.push([aka.some((x) => s.map.get(x)?.ayol) ? "Aka-uka, opa-singillari" : "Aka-ukalari", aka.map(link).join(", ")]);

    const tashqiRoyxat = Object.entries(t).map(([k, v]) => {
      const nom = { shaxs: "Shaxsning o‘zi (darslikda tilga olinmagan)", ota: "Otasi", ona: "Onasi", juft: "Nikohi", tug: "Tug‘ilgan yili", vaf: "Vafot yili" }[k] || k;
      return `<li>${nom} — ${h(v)}</li>`;
    });
    for (const x of p.taxt || []) for (const [k, v] of Object.entries(x.tashqi || {})) tashqiRoyxat.push(`<li>${h(s.taxtMap.get(x.t).nomi)}: ${k === "yildan" ? "taxtga chiqqan" : "taxtdan ketgan"} yili — ${h(v)}</li>`);

    kartEl.innerHTML = `
      <button class="yop" type="button" aria-label="Yopish">×</button>
      <h2>${h(p.ism)}${tashqiBelgi(t.shaxs)}</h2>
      ${p.laqab ? `<p class="laqab">${h(p.laqab)}</p>` : ""}
      ${p.variant?.length ? `<p class="laqab">Boshqa yozilishi: ${p.variant.map(h).join(", ")}</p>` : ""}
      ${umr(p) ? `<p class="umr">${umr(p)}${tashqiBelgi(t.tug || t.vaf)}</p>` : ""}
      ${p.taxt?.length ? `<h3>${s.turi === "rahbarlar" ? "Lavozimlari" : "Hukmronligi"}</h3><ul class="taxt-royxat">${p.taxt
        .map((x) => {
          const tx = s.taxtMap.get(x.t);
          const tb = x.tashqi ? tashqiBelgi(Object.values(x.tashqi)[0]) : "";
          return `<li><span class="raqam b${tx.rang}" title="${h(tx.nomi)}: ${x.tartib}-o‘rin">${x.tartib}</span>
            <span><b>${taxtYil(x)}</b>${tb} · ${h(x.joy || tx.nomi)}</span>
            <small>${s.turi === "rahbarlar" ? `${h(tx.nomi)} (ro‘yxatda ${x.tartib}-o‘rin)` : `${h(tx.nomi)} taxtida ${x.tartib}-hukmdor`}${x.izoh ? ". " + h(x.izoh) : ""}</small></li>`;
        })
        .join("")}</ul>` : ""}
      ${qarindosh.length ? `<h3>Qarindoshlari</h3><dl class="qarindosh">${qarindosh.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>` : ""}
      ${p.ish?.length ? `<h3>Asosiy ishlari</h3><ul class="ishlar">${p.ish.map((x) => `<li>${h(x)}</li>`).join("")}</ul>` : ""}
      ${p.izoh ? `<p class="eslatma">${h(p.izoh)}</p>` : ""}
      ${(p.kopruk || []).map((k) => (S[k.sulola] ? `<a class="tugma kopruk-havola" href="#/s/${k.sulola}/${k.id}">${h(S[k.sulola].nomi)} shajarasida →</a>` : `<p class="manbalar" style="margin-top:12px">${h(nomBer(k.sulola))} shajarasida ham bo‘ladi${rejada(k.sulola) ? " (tayyorlanmoqda)" : ""}</p>`)).join("")}
      <h3>Manbalar</h3>
      <div class="manbalar">
        ${(p.b || []).map((b) => `<span>Darslik: ${betMatn(b)}</span>`).join("") || "<span>Darslikda tilga olinmagan</span>"}
        ${tashqiRoyxat.length ? `<span><span class="yulduz-izoh">*</span> Darslikda yo‘q ma’lumotlar:</span><ul class="ishlar">${tashqiRoyxat.join("")}</ul>` : ""}
        ${testHavolalari(s, p)}
      </div>`;
    kartEl.hidden = false;
    kartEl.scrollTop = 0;
    kartEl.querySelector(".yop").onclick = () => kartYop(true);
  }
  function kartYop(foydalanuvchi) {
    if (kartEl.hidden) return;
    kartEl.hidden = true;
    const f = kartYopilsa;
    kartYopilsa = null;
    if (foydalanuvchi && f) f();
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") kartYop(true); });

  function testHavolalari(s, p) {
    const sinflar = new Set((p.b || []).map((b) => b.sinf));
    const t = (s.test || []).filter((x) => !sinflar.size || sinflar.has(x.sinf));
    if (!t.length || window.BITTA_FAYL) return "";
    return `<span>Testlar: ${t.map((x) => `<a href="../testlar/#/${x.sinf}/${x.mavzu}">${x.sinf}-sinf, ${x.mavzu}-§</a>`).join(", ")}</span>${platformaHavola(t)}`;
  }
  const platformaHavola = (t) => {
    const p = t.filter((x) => (window.PLATFORMA_MAVZU || []).includes(`${x.sinf}-${x.mavzu}`));
    return p.length ? `<span>Interaktiv mavzu: ${p.map((x) => `<a href="../platforma/#/${x.sinf}/${x.mavzu}">${x.sinf}-sinf, ${x.mavzu}-§</a>`).join(", ")}</span>` : "";
  };
  const nomBer = (id) => S[id]?.nomi || REJA.find((r) => r[0] === id)?.[1] || id[0].toUpperCase() + id.slice(1).replace(/-/g, " ");
  const rejada = (id) => REJA.some((r) => r[0] === id);

  // ---------- qidiruv ----------
  const qInput = document.getElementById("qidir");
  const qNatija = document.getElementById("topilgan");
  let qFaol = -1;
  function qidir() {
    const q = norm(qInput.value);
    if (q.length < 2) { qNatija.hidden = true; return; }
    const top = [];
    for (const s of Object.values(S)) {
      for (const p of s.shaxslar) {
        const n = norm(p.ism), l = [p.laqab, ...(p.variant || [])].filter(Boolean).map(norm).join(" | ");
        const ball = n.startsWith(q) ? 0 : n.split(" ").some((w) => w.startsWith(q)) ? 1 : n.includes(q) || l.includes(q) ? 2 : -1;
        if (ball >= 0) top.push({ s, p, ball });
      }
    }
    top.sort((a, b) => a.ball - b.ball || b.p.hukmdor - a.p.hukmdor);
    qFaol = -1;
    qNatija.innerHTML = top.length
      ? top.slice(0, 12).map(({ s, p }) => {
          const tx = p.taxt?.length ? p.taxt.map((x) => oraliq(x.yildan, x.yilgacha)).join(", ") : umr(p);
          return `<a href="#/s/${s.id}/${p.id}">${h(p.ism)}${p.laqab ? ` <span style="color:var(--xira)">(${h(p.laqab)})</span>` : ""}<small>${h(s.nomi)}${tx ? " · " + tx : ""}</small></a>`;
        }).join("")
      : `<p>Topilmadi</p>`;
    qNatija.hidden = false;
  }
  qInput.addEventListener("input", qidir);
  qInput.addEventListener("focus", qidir);
  qInput.addEventListener("keydown", (e) => {
    const a = [...qNatija.querySelectorAll("a")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      qFaol = (qFaol + (e.key === "ArrowDown" ? 1 : -1) + a.length) % a.length;
      a.forEach((x, i) => x.classList.toggle("faol", i === qFaol));
    } else if (e.key === "Enter" && a.length) {
      location.hash = (a[qFaol] || a[0]).getAttribute("href");
      qNatija.hidden = true; qInput.blur();
    } else if (e.key === "Escape") { qNatija.hidden = true; qInput.blur(); }
  });
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".qidiruv")) qNatija.hidden = true; });
  qNatija.addEventListener("click", (e) => { if (e.target.closest("a")) { qNatija.hidden = true; qInput.value = ""; } });

  // ---------- bosh sahifa ----------
  function boshSahifa() {
    document.title = "Sulolalar shajarasi";
    const tayyor = Object.values(S);
    const qism = DAVRLAR.map((d) => {
      const bu = tayyor.filter((s) => s.davr === d.id).map((s) => ({ s, y: s.yillar[0] }));
      const kut = REJA.filter((r) => r[2] === d.id && !S[r[0]]).map((r) => ({ r, y: r[3] }));
      const hammasi = [...bu, ...kut].sort((a, b) => a.y - b.y);
      if (!hammasi.length) return "";
      return `<h2 class="davr-sarlavha">${d.nomi} <span>${d.izoh}</span></h2><div class="kartalar">${hammasi
        .map(({ s, r }) => {
          if (r) return `<div class="karta kutilmoqda"><h3>${h(r[1])}</h3><span class="mayda">tayyorlanmoqda</span></div>`;
          const hukm = s.shaxslar.filter((p) => p.hukmdor).length;
          const birlik = s.turi === "rahbarlar" ? "rahbar" : "hukmdor";
          const natija = oqi("natija:" + s.id, {});
          const bajarilgan = Object.values(natija).filter((v) => v >= 80).length;
          const sinflar = window.SULOLALAR.find((x) => x.id === s.id)?.sinflar || [];
          return `<a class="karta" href="#/s/${s.id}"><h3>${h(s.nomi)}</h3><span class="yillar">${oraliq(...s.yillar)}</span>
            <span class="mayda">${hukm} ${birlik} ·${s.turi === "rahbarlar" ? "" : ` ${s.shaxslar.length} shaxs ·`} ${sinflar.join(", ")}-sinf</span>
            ${bajarilgan ? `<span class="mashq-belgi">✓ Mashq: ${bajarilgan}/${s.turi === "rahbarlar" ? 2 : 4}</span>` : ""}</a>`;
        })
        .join("")}</div>`;
    }).join("");
    ilova.innerHTML = `
      <section class="bosh-sarlavha">
        <h1>Sulolalar va hukmdorlar shajarasi</h1>
        <p>O‘zbekiston tarixi darsliklari (6–11-sinf) asosida: kim kimning farzandi, taxtga kim va qaysi tartibda chiqqan, qaysi sulolalar o‘zaro bog‘liq. Hukmdorni bosing – uning kartochkasi ochiladi.</p>
      </section>
      ${qism}
      <p class="izohlar-qator"><span><span class="yulduz-izoh">*</span> – darslikda yo‘q, ishonchli ilmiy manbadan olingan ma’lumot</span><span>Darslik beti har kartochkada ko‘rsatilgan</span></p>`;
  }

  // ---------- yo'naltirish ----------
  let joriy = { tur: null, sid: null };
  function yonalish() {
    const q = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const bolim = q[0] === "vaqt" ? "vaqt" : q[0] === "s" || q[0] === "mashq" ? "" : "bosh";
    document.querySelectorAll(".menyu a").forEach((a) => (a.dataset.bolim === bolim ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));

    if (q[0] === "s" && S[q[1]]) {
      const s = S[q[1]];
      if (joriy.tur !== "s" || joriy.sid !== s.id) {
        kartYop();
        window.Daraxt.sahifa(ilova, s);
        joriy = { tur: "s", sid: s.id };
        window.scrollTo(0, 0);
      }
      window.Daraxt.tanla(q[2] || null);
      if (q[2] && s.map.has(q[2])) kartochka(s.id, q[2], { yopilsa: () => history.replaceState(null, "", `#/s/${s.id}`) || window.Daraxt.tanla(null) });
      else kartYop();
      return;
    }
    kartYop();
    if (q[0] === "vaqt") { joriy = { tur: "vaqt" }; window.Vaqt.sahifa(ilova, Object.values(S), q[1] ? Number(q[1]) : null); }
    else if (q[0] === "mashq" && S[q[1]]) { joriy = { tur: "mashq", sid: q[1] }; window.Mashq.sahifa(ilova, S[q[1]], q[2]); }
    else { joriy = { tur: "bosh" }; boshSahifa(); }
    window.scrollTo(0, 0);
  }

  window.Shajara = { S, h, yil, oraliq, taxtYil, umr, norm, saqla, oqi, tashqiBelgi, kartochka, kartYop, nomBer, rejada, DAVRLAR };
  addEventListener("hashchange", yonalish);
  // bitta faylda boshqa saytlarga havolalar ishlamaydi
  if (window.BITTA_FAYL) document.querySelectorAll("[data-sayt]").forEach((a) => a.remove());
  // hamma skriptlar (daraxt, vaqt, mashq) yuklangach boshlaymiz
  const boshla = () => yuklash().then(yonalish);
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", boshla);
  else boshla();
})();
