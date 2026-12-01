/* Mashqlar: savollar sulola ma'lumotidan avtomatik yasaladi. Faqat darslikdagi ma'lumotlardan foydalaniladi. */
window.Mashq = (() => {
  const { h, oraliq, saqla, oqi } = window.Shajara;
  const TURLAR = [
    { id: "daraxt", nomi: "Daraxtni tikla" },
    { id: "tartib", nomi: "Taxt tartibi" },
    { id: "kim", nomi: "Kim kimning…" },
    { id: "yil", nomi: "Yil va hukmdor" },
  ];
  const aralash = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const darslikda = (p) => !!p.b?.length && !p.tashqi?.shaxs;
  const betMatn = (p) => (p.b?.[0] ? ` (${p.b[0].sinf}-sinf, ${[].concat(p.b[0].bet)[0]}-bet)` : "");
  const ning = (ism) => (/ [IVX]+$/.test(ism) ? ism + " ning" : ism + "ning");
  const farzandSoz = (p) => (p.ayol ? "qizi" : "o‘g‘li");

  // ---------- savol yasovchilar ----------
  function daraxtTopshiriq(s) {
    const lay = window.Daraxt.joylash(s, true);
    const nomzod = lay.tugunlar.filter((n) => n.p.hukmdor && darslikda(n.p));
    if (nomzod.length < 3) return null;
    const tanlangan = aralash(nomzod).slice(0, Math.min(5, nomzod.length)).map((n) => n.p);
    return { lay, yashirin: tanlangan };
  }
  function tartibTopshiriq(s) {
    const variant = s.taxtlar
      .map((t) => {
        const bandlar = [];
        const yillar = new Set();
        s.shaxslar.forEach((p) => (p.taxt || []).forEach((x) => {
          if (x.t === t.id && darslikda(p) && !x.tashqi?.yildan && !yillar.has(x.yildan) && !bandlar.some((b) => b.p === p)) { yillar.add(x.yildan); bandlar.push({ p, x }); }
        }));
        return { t, bandlar };
      })
      .filter((v) => v.bandlar.length >= 4);
    if (!variant.length && s.turi === "rahbarlar") {
      // rahbarlar: barcha lavozimlar bitta ro'yxatda, lavozimga kelgan yili bo'yicha
      const bandlar = [], yillar = new Set();
      s.shaxslar.forEach((p) => (p.taxt || []).forEach((x) => {
        if (darslikda(p) && !x.tashqi?.yildan && !yillar.has(x.yildan) && !bandlar.some((b) => b.p === p)) { yillar.add(x.yildan); bandlar.push({ p, x }); }
      }));
      if (bandlar.length >= 4) variant.push({ t: { id: "_hammasi", nomi: "Rahbarlar" }, bandlar });
    }
    if (!variant.length) return null;
    const v = variant[(Math.random() * variant.length) | 0];
    const bandlar = aralash(v.bandlar).slice(0, 6);
    return { t: v.t, togri: [...bandlar].sort((a, b) => a.x.yildan - b.x.yildan), joriy: aralash(bandlar) };
  }
  function kimTopshiriq(s) {
    const juftlar = s.shaxslar.filter((p) => p.ota && s.map.has(p.ota) && !p.tashqi?.ota && darslikda(p) && darslikda(s.map.get(p.ota)));
    if (juftlar.length < 2) return null;
    const erkaklar = s.shaxslar.filter((p) => !p.ayol && darslikda(p));
    const savollar = [];
    for (const p of aralash(juftlar)) {
      const ota = s.map.get(p.ota);
      if (Math.random() < 0.5 || ota.farzand.length === 1) {
        const xato = aralash(erkaklar.filter((x) => x !== p && x !== ota && !p.farzand.includes(x.id))).slice(0, 3);
        if (xato.length < 2) continue;
        savollar.push({ matn: `${p.ism} kimning ${farzandSoz(p)}?`, togri: ota, variant: aralash([ota, ...xato]), izoh: `${p.ism} – ${ning(ota.ism)} ${farzandSoz(p)}${betMatn(p)}.` });
      } else {
        const xato = aralash(erkaklar.filter((x) => x !== ota && !ota.farzand.includes(x.id) && x.id !== ota.ota)).slice(0, 3);
        if (xato.length < 2) continue;
        savollar.push({ matn: `Quyidagilardan qaysi biri ${ning(ota.ism)} farzandi?`, togri: p, variant: aralash([p, ...xato]), izoh: `${p.ism} – ${ning(ota.ism)} ${farzandSoz(p)}${betMatn(p)}.` });
      }
      if (savollar.length >= 8) break;
    }
    return savollar.length >= 2 ? { savollar, i: 0, togri: 0 } : null;
  }
  function yilTopshiriq(s) {
    const band = [];
    const korilgan = new Set();
    for (const p of aralash(s.shaxslar)) {
      if (!darslikda(p)) continue;
      const x = (p.taxt || []).find((x) => !x.tashqi && !x.hozir && x.yilgacha !== undefined && x.yilgacha !== x.yildan);
      if (!x) continue;
      const kalit = oraliq(x.yildan, x.yilgacha);
      if (korilgan.has(kalit)) continue;
      korilgan.add(kalit);
      band.push({ p, x, kalit });
      if (band.length === 5) break;
    }
    if (band.length < 3) return null;
    return { band, ong: aralash(band), xato: 0, juft: 0 };
  }

  // ---------- sahifa ----------
  function sahifa(el, s, turId) {
    const turlar = s.turi === "rahbarlar" ? TURLAR.filter((t) => t.id === "tartib" || t.id === "yil") : TURLAR;
    const tur = turlar.find((t) => t.id === turId) || turlar[0];
    const nomi = (t) => (s.turi === "rahbarlar" ? { tartib: "Kim avval?", yil: "Yil va rahbar" }[t.id] : t.nomi);
    document.title = `${s.nomi} – mashq`;
    const natija = oqi("natija:" + s.id, {});
    el.innerHTML = `
      <section class="sulola-bosh mashq">
        <a class="orqaga" href="#/s/${s.id}">${h(s.nomi)} shajarasi</a>
        <h1>Mashq: ${h(s.nomi)}</h1>
        <div class="mashq-turlari" role="group" aria-label="Mashq turi">${turlar.map((t) => `<button type="button" data-tur="${t.id}" aria-pressed="${t.id === tur.id}">${nomi(t)}${natija[t.id] !== undefined ? `<small>${natija[t.id]}%</small>` : ""}</button>`).join("")}</div>
      </section>
      <div class="mashq"><div class="mashq-varaq"></div></div>`;
    el.querySelectorAll("[data-tur]").forEach((b) => (b.onclick = () => history.replaceState(null, "", `#/mashq/${s.id}/${b.dataset.tur}`) || sahifa(el, s, b.dataset.tur)));
    const varaq = el.querySelector(".mashq-varaq");
    const yakun = (ball, jami) => {
      const foiz = Math.round((ball / jami) * 100);
      const eski = oqi("natija:" + s.id, {});
      if (!(eski[tur.id] >= foiz)) { eski[tur.id] = foiz; saqla("natija:" + s.id, eski); }
      const qator = document.createElement("div");
      qator.className = "natija-qator";
      qator.innerHTML = `<span class="ball ${foiz >= 80 ? "yaxshi" : foiz >= 50 ? "orta" : "past"}">Natija: ${ball} / ${jami}</span>
        <button type="button" class="tugma asosiy">Yana bir bor</button>
        <a class="tugma" href="#/s/${s.id}">Shajaraga qaytish</a>`;
      qator.querySelector("button").onclick = () => sahifa(el, s, tur.id);
      varaq.append(qator);
      el.querySelector(`[data-tur="${tur.id}"]`).innerHTML = `${nomi(tur)}<small>${oqi("natija:" + s.id, {})[tur.id]}%</small>`;
    };
    ({ daraxt: daraxtMashq, tartib: tartibMashq, kim: kimMashq, yil: yilMashq })[tur.id](varaq, s, yakun);
  }
  const bosh = (varaq, sarlavha, yoriq) => { varaq.innerHTML = `<h2>${sarlavha}</h2><p class="yoriq">${yoriq}</p>`; };
  const yetarliEmas = (varaq) => { varaq.innerHTML += `<p class="xabar">Bu sulolada bu mashq uchun darslik ma’lumoti yetarli emas.</p>`; };

  // 1. Daraxtni tikla
  function daraxtMashq(varaq, s, yakun) {
    bosh(varaq, "Daraxtni tikla", "Shajarada ba’zi hukmdorlar yashirilgan. Ismni bosib, so‘ng «?» katakni bosing – yoki ismni katakka sudrab olib boring.");
    const t = daraxtTopshiriq(s);
    if (!t) return yetarliEmas(varaq);
    const uyalar = new Set(t.yashirin.map((p) => p.id));
    const { lay } = t;
    const joy = document.createElement("div");
    joy.innerHTML = `<div class="mashq-daraxt"><svg viewBox="-12 -16 ${lay.en + 24} ${lay.boy + 32}">${window.Daraxt.svgIchi(s, lay, { uyalar })}</svg></div>
      <div class="ismlar">${aralash(t.yashirin).map((p) => `<button type="button" class="ism-chip" data-id="${p.id}" aria-pressed="false">${h(p.ism)}</button>`).join("")}</div>
      <p class="tushuntirish" hidden></p>`;
    varaq.append(joy);
    const svg = joy.querySelector("svg");
    const keng = joy.querySelector(".mashq-daraxt").clientWidth;
    const mash = Math.max(Math.min(1, (keng - 2) / (lay.en + 24)), 0.72);
    svg.setAttribute("width", (lay.en + 24) * mash);
    svg.setAttribute("height", (lay.boy + 32) * mash);
    const tush = joy.querySelector(".tushuntirish");
    let tanlangan = null, xato = 0, qoldi = uyalar.size;
    const chiplar = joy.querySelectorAll(".ism-chip");
    const tanla = (b) => { tanlangan = b && !b.classList.contains("ishlatilgan") ? b : null; chiplar.forEach((c) => c.setAttribute("aria-pressed", String(c === tanlangan))); };
    const qoy = (chip, uya) => {
      if (!chip || !uya || uya.classList.contains("togri")) return;
      const id = chip.dataset.id, kerak = uya.dataset.uya;
      if (id === kerak) {
        uya.classList.add("togri");
        const p = s.map.get(id);
        const n = lay.byId.get(id);
        uya.querySelector(".soroq").remove();
        uya.insertAdjacentHTML("beforeend", `<text x="${window.Daraxt.W / 2}" y="${n.h / 2 + 5}" text-anchor="middle">${h(p.ism.length > 22 ? p.ism.slice(0, 21) + "…" : p.ism)}</text>`);
        chip.classList.add("ishlatilgan"); chip.disabled = true;
        tanla(null);
        const ota = p.ota && s.map.get(p.ota);
        tush.hidden = false;
        tush.textContent = `To‘g‘ri: ${p.ism}${ota ? ` – ${ning(ota.ism)} ${farzandSoz(p)}` : ""}${betMatn(p)}.`;
        if (--qoldi === 0) yakun(Math.max(0, uyalar.size - xato), uyalar.size);
      } else {
        xato++;
        uya.classList.add("xato");
        setTimeout(() => uya.classList.remove("xato"), 600);
        tush.hidden = false;
        tush.textContent = `${s.map.get(id).ism} bu yerda emas – qarindoshlik chiziqlariga qarang.`;
      }
    };
    svg.addEventListener("click", (e) => { const u = e.target.closest(".uya"); if (u && tanlangan) qoy(tanlangan, u); });
    // sudrash
    chiplar.forEach((chip) => {
      chip.addEventListener("pointerdown", (e) => {
        if (chip.disabled) return;
        e.preventDefault();
        const b = { x: e.clientX, y: e.clientY, soya: null };
        const pid = e.pointerId;
        const harakat = (m) => {
          if (m.pointerId !== pid) return;
          if (!b.soya && Math.hypot(m.clientX - b.x, m.clientY - b.y) > 6) {
            b.soya = chip.cloneNode(true); b.soya.classList.add("sudralma"); b.soya.setAttribute("aria-pressed", "true"); document.body.append(b.soya);
          }
          if (b.soya) {
            b.soya.style.left = m.clientX + "px"; b.soya.style.top = m.clientY + "px";
            svg.querySelectorAll(".uya").forEach((u) => u.classList.remove("ustida"));
            document.elementFromPoint(m.clientX, m.clientY)?.closest(".uya")?.classList.add("ustida");
          }
        };
        const qoyib = (u) => {
          if (u.pointerId !== pid) return;
          removeEventListener("pointermove", harakat);
          removeEventListener("pointerup", qoyib);
          removeEventListener("pointercancel", qoyib);
          svg.querySelectorAll(".uya").forEach((x) => x.classList.remove("ustida"));
          if (b.soya) {
            b.soya.remove();
            if (u.type === "pointerup") qoy(chip, document.elementFromPoint(u.clientX, u.clientY)?.closest(".uya"));
          } else if (u.type === "pointerup") tanla(tanlangan === chip ? null : chip);
        };
        addEventListener("pointermove", harakat);
        addEventListener("pointerup", qoyib);
        addEventListener("pointercancel", qoyib);
      });
      chip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tanla(tanlangan === chip ? null : chip); } });
    });
    svg.querySelectorAll(".uya").forEach((u) => {
      u.setAttribute("tabindex", "0"); u.setAttribute("role", "button"); u.setAttribute("aria-label", "Yashirin hukmdor katagi");
      u.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && tanlangan) { e.preventDefault(); qoy(tanlangan, u); } });
    });
  }

  // 2. Taxt tartibi
  function tartibMashq(varaq, s, yakun) {
    const t = tartibTopshiriq(s);
    bosh(varaq, s.turi === "rahbarlar" ? "Kim avval?" : "Taxt tartibi", !t ? "" : t.t.id === "_hammasi" ? "Rahbarlarni lavozimga kelgan yili tartibida joylang (eng birinchisi yuqorida)." : `${h(t.t.nomi)} taxtiga chiqqan hukmdorlarni taxtga chiqish tartibida joylang (eng birinchisi yuqorida).`);
    if (!t) return yetarliEmas(varaq);
    const ol = document.createElement("ol");
    ol.className = "tartib-royxat";
    const tugma = document.createElement("div");
    tugma.className = "natija-qator";
    tugma.innerHTML = `<button type="button" class="tugma asosiy">Tekshirish</button>`;
    varaq.append(ol, tugma);
    let tekshirildi = false;
    const chiz = () => {
      ol.innerHTML = t.joriy.map((b, i) => {
        const holat = tekshirildi ? (t.togri[i] === b ? "togri" : "xato") : "";
        return `<li class="${holat}"><span>${h(b.p.ism)}${tekshirildi ? ` <small>${oraliq(b.x.yildan, b.x.yilgacha)}</small>` : ""}</span>
          ${tekshirildi ? "" : `<button type="button" data-i="${i}" data-d="-1" aria-label="Yuqoriga" ${i === 0 ? "disabled" : ""}>↑</button><button type="button" data-i="${i}" data-d="1" aria-label="Pastga" ${i === t.joriy.length - 1 ? "disabled" : ""}>↓</button>`}</li>`;
      }).join("");
      ol.querySelectorAll("button").forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i, j = i + +b.dataset.d;
        [t.joriy[i], t.joriy[j]] = [t.joriy[j], t.joriy[i]];
        chiz();
        ol.querySelector(`button[data-i="${j}"][data-d="${b.dataset.d}"]`)?.focus() || ol.querySelector(`button[data-i="${j}"]`)?.focus();
      }));
    };
    chiz();
    tugma.querySelector("button").onclick = () => {
      tekshirildi = true; chiz(); tugma.remove();
      const ball = t.joriy.filter((b, i) => t.togri[i] === b).length;
      if (ball < t.joriy.length) {
        const p = document.createElement("p");
        p.className = "tushuntirish";
        p.textContent = "To‘g‘ri tartib: " + t.togri.map((b) => `${b.p.ism} (${b.x.yildan})`).join(" → ");
        varaq.append(p);
      }
      yakun(ball, t.joriy.length);
    };
  }

  // 3. Kim kimning…
  function kimMashq(varaq, s, yakun) {
    bosh(varaq, "Kim kimning…", "Qarindoshlikni toping. Savollar faqat darslikdagi bog‘lanishlardan tuzilgan.");
    const t = kimTopshiriq(s);
    if (!t) return yetarliEmas(varaq);
    const joy = document.createElement("div");
    varaq.append(joy);
    const savol = () => {
      const q = t.savollar[t.i];
      joy.innerHTML = `<p class="savol-sanoq">${t.i + 1}-savol / ${t.savollar.length}</p><p class="savol-matn">${h(q.matn)}</p>
        <div class="variantlar">${q.variant.map((v, i) => `<button type="button" data-i="${i}">${h(v.ism)}</button>`).join("")}</div>`;
      joy.querySelectorAll("button").forEach((b) => (b.onclick = () => {
        const tanlov = q.variant[+b.dataset.i];
        const togri = tanlov === q.togri;
        if (togri) t.togri++;
        joy.querySelectorAll(".variantlar button").forEach((x, i) => { x.disabled = true; if (q.variant[i] === q.togri) x.classList.add("togri"); });
        if (!togri) b.classList.add("xato");
        joy.insertAdjacentHTML("beforeend", `<p class="tushuntirish">${togri ? "To‘g‘ri! " : ""}${h(q.izoh)}</p>`);
        if (t.i + 1 < t.savollar.length) {
          joy.insertAdjacentHTML("beforeend", `<div class="natija-qator"><button type="button" class="tugma asosiy">Keyingi savol</button></div>`);
          const k = joy.querySelector(".natija-qator button");
          k.onclick = () => { t.i++; savol(); };
          k.focus();
        } else yakun(t.togri, t.savollar.length);
      }));
    };
    savol();
  }

  // 4. Yil va hukmdor
  function yilMashq(varaq, s, yakun) {
    bosh(varaq, s.turi === "rahbarlar" ? "Yil va rahbar" : "Yil va hukmdor", s.turi === "rahbarlar" ? "Rahbarni bosing, so‘ng uning lavozimdagi yillarini bosing." : "Hukmdorni bosing, so‘ng uning hukmronlik yillarini bosing.");
    const t = yilTopshiriq(s);
    if (!t) return yetarliEmas(varaq);
    const joy = document.createElement("div");
    joy.className = "moslash";
    joy.innerHTML = `<div class="ustun">${t.band.map((b, i) => `<button type="button" data-chap="${i}" aria-pressed="false">${h(b.p.ism)}</button>`).join("")}</div>
      <div class="ustun">${t.ong.map((b) => `<button type="button" class="yil-b" data-ong="${t.band.indexOf(b)}">${b.kalit}</button>`).join("")}</div>`;
    const tush = document.createElement("p");
    tush.className = "tushuntirish"; tush.hidden = true;
    varaq.append(joy, tush);
    let chap = null;
    joy.querySelectorAll("[data-chap]").forEach((b) => (b.onclick = () => {
      if (b.classList.contains("juftlangan")) return;
      chap = chap === b ? null : b;
      joy.querySelectorAll("[data-chap]").forEach((x) => x.setAttribute("aria-pressed", String(x === chap)));
    }));
    joy.querySelectorAll("[data-ong]").forEach((b) => (b.onclick = () => {
      if (!chap || b.classList.contains("juftlangan")) return;
      const bd = t.band[+chap.dataset.chap];
      if (b.dataset.ong === chap.dataset.chap) {
        for (const x of [chap, b]) { x.classList.add("juftlangan", "togri"); x.setAttribute("aria-pressed", "false"); }
        tush.hidden = false;
        tush.textContent = `${bd.p.ism}: ${bd.kalit}, ${bd.x.joy || s.taxtMap.get(bd.x.t).nomi}${betMatn(bd.p)}.`;
        chap = null;
        if (++t.juft === t.band.length) yakun(Math.max(0, t.band.length - t.xato), t.band.length);
      } else {
        t.xato++;
        b.classList.add("xato"); setTimeout(() => b.classList.remove("xato"), 600);
      }
    }));
  }

  return { sahifa };
})();
