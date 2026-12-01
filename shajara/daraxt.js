/* Shajara daraxti: joylashtirish, SVG chizish, surish/kattalashtirish, telefon uchun ichma-ich ro'yxat. */
window.Daraxt = (() => {
  const { h, oraliq, umr, saqla, oqi } = window.Shajara;
  const W = 176, HH = 64, HO = 50, GX = 18, GY = 58;

  // ---------- joylashtirish ----------
  function joylash(s, faqat) {
    const get = (id) => s.map.get(id);
    const otasi = (p) => (p.ota && s.map.has(p.ota) ? p.ota : p.ona && s.map.has(p.ona) ? p.ona : null);
    const daraxtda = (p) => !(p.ayol && !otasi(p));
    const memo = new Map();
    const hukmdorBor = (p) => {
      if (!memo.has(p.id)) memo.set(p.id, p.hukmdor || p.farzand.some((c) => hukmdorBor(get(c))));
      return memo.get(p.id);
    };
    const qoldir = (p) => daraxtda(p) && (!faqat || hukmdorBor(p));
    const bolalar = (p) => p.farzand.map(get).filter(qoldir);
    const tugunlar = [], chiziqlar = [];
    let x0 = 0;
    const joyla = (p, d) => {
      const ch = bolalar(p);
      const n = { p, d, h: p.hukmdor ? HH : HO };
      if (!ch.length) { n.x = x0 + W / 2; x0 += W + GX; }
      else {
        const k = ch.map((c) => joyla(c, d + 1));
        n.x = (k[0].x + k.at(-1).x) / 2;
        for (const c of k) chiziqlar.push({ ota: n, bola: c, tashqi: !!(c.p.tashqi?.ota || c.p.tashqi?.shaxs || p.tashqi?.shaxs) });
      }
      n.y = d * (HH + GY) + (HH - n.h) / 2;
      tugunlar.push(n);
      return n;
    };
    s.shaxslar.filter((p) => qoldir(p) && !otasi(p)).forEach((r) => { joyla(r, 0); x0 += GX * 2; });
    const chuqur = Math.max(0, ...tugunlar.map((n) => n.d));
    return { tugunlar, chiziqlar, en: Math.max(W, x0 - GX * 3), boy: (chuqur + 1) * (HH + GY) - GY, byId: new Map(tugunlar.map((n) => [n.p.id, n])), bolalar };
  }

  const qatorla = (ism) => {
    if (ism.length <= 20) return [ism];
    const so = ism.split(" ");
    let a = "";
    while (so.length && (a + " " + so[0]).trim().length <= 20) a = (a + " " + so.shift()).trim();
    if (!a) a = so.shift();
    const b = so.join(" ");
    return b ? [a, b.length > 22 ? b.slice(0, 21) + "…" : b] : [a];
  };
  const taxtOraliq = (p) => {
    const t = p.taxt;
    const bosh = Math.min(...t.map((x) => x.yildan));
    const ox = t.map((x) => x.yilgacha).filter((v) => v !== undefined);
    return oraliq(bosh, ox.length ? Math.max(...ox) : undefined);
  };

  function tugunSvg(s, n, { uya } = {}) {
    const p = n.p, x = n.x - W / 2, y = n.y;
    if (uya) {
      return `<g class="uya" data-uya="${p.id}" transform="translate(${x},${y})"><rect class="asos" width="${W}" height="${n.h}" rx="10"/>
        <text class="soroq" x="${W / 2}" y="${n.h / 2 + 7}" text-anchor="middle">?</text></g>`;
    }
    const rang = p.hukmdor ? s.taxtMap.get(p.taxt[0].t).rang : null;
    const qator = qatorla(p.ism);
    const yulduz = p.tashqi?.shaxs ? "*" : "";
    const matnY = qator.length === 2 ? n.h / 2 - 10 : n.h / 2 - 3;
    const yillar = p.hukmdor ? taxtOraliq(p) : umr(p);
    const nishon = (p.taxt || [])
      .map((t, i) => {
        const tx = s.taxtMap.get(t.t);
        return `<g class="nishon" transform="translate(${6 + i * 23},0)"><title>${h(tx.nomi)} taxtida ${t.tartib}-hukmdor (${oraliq(t.yildan, t.yilgacha)})</title><circle r="10.5" class="f${tx.rang}"/><text>${t.tartib}</text></g>`;
      })
      .join("");
    return `<g class="tugun${p.hukmdor ? " hukmdor" : ""}${yulduz ? " tashqi" : ""}" data-id="${p.id}" transform="translate(${x},${y})" tabindex="0" role="button" aria-label="${h(p.ism)}">
      <rect class="asos${rang !== null ? ` o${rang} s${rang}` : ""}" width="${W}" height="${n.h}" rx="10"/>
      <text x="${W / 2}" y="${matnY + (yillar ? 0 : 7)}" text-anchor="middle">${qator.map((q, i) => `<tspan class="ism" x="${W / 2}" dy="${i ? 16 : 0}">${h(q)}${i === qator.length - 1 && yulduz ? `<tspan class="yulduz"> *</tspan>` : ""}</tspan>`).join("")}</text>
      ${yillar ? `<text class="yil" x="${W / 2}" y="${n.h - 9}" text-anchor="middle">${yillar}</text>` : ""}
      ${nishon}</g>`;
  }
  const chiziqSvg = (c) => {
    const px = c.ota.x, py = c.ota.y + c.ota.h, cx = c.bola.x, cy = c.bola.y;
    const my = c.bola.d * (HH + GY) - GY / 2;
    return `<path class="chiziq${c.tashqi ? " tashqi" : ""}" data-bola="${c.bola.p.id}" d="M${px},${py} V${my} H${cx} V${cy}"/>`;
  };
  function svgIchi(s, lay, opt = {}) {
    return `<g class="chiziqlar">${lay.chiziqlar.map(chiziqSvg).join("")}</g><g class="tugunlar">${lay.tugunlar
      .map((n) => tugunSvg(s, n, { uya: opt.uyalar?.has(n.p.id) }))
      .join("")}</g>`;
  }

  // ---------- sahifa ----------
  let H = null; // joriy holat

  function sahifa(el, s) {
    const tor = matchMedia("(max-width: 700px)").matches;
    const faqat = oqi("faqat", false);
    const korinish = oqi("korinish", null) || (tor ? "royxat" : "daraxt");
    const rahbar = s.turi === "rahbarlar";
    document.title = `${s.nomi} – shajara`;
    const S = window.Shajara.S;
    el.innerHTML = `
      <section class="sulola-bosh">
        <a class="orqaga" href="#/">Barcha sulolalar</a>
        <h1>${h(s.nomi)}<small>${oraliq(...s.yillar)}</small></h1>
        ${s.tavsif ? `<p>${h(s.tavsif)}</p>` : ""}
        <div class="chiplar"><b>${rahbar ? "Lavozimlar" : "Taxtlar"}:</b>${s.taxtlar.map((t) => `<span class="chip"><i class="b${t.rang}"></i>${h(t.nomi)} · ${t.soni}</span>`).join("")}</div>
        ${s.bogliq?.length ? `<div class="chiplar"><b>Bog‘liq:</b>${s.bogliq
          .map((b) => (S[b.id] ? `<a class="chip" href="#/s/${b.id}" title="${h(b.izoh)}">${h(S[b.id].nomi)}</a>` : `<span class="chip ochmagan" title="${h(b.izoh)}${window.Shajara.rejada(b.id) ? " (tayyorlanmoqda)" : ""}">${h(window.Shajara.nomBer(b.id))}</span>`))
          .join("")}</div>` : ""}
        <div class="asboblar">${rahbar ? "" : `
          <div class="guruh" role="group" aria-label="Kimlar ko‘rinsin">
            <button type="button" data-faqat="0" aria-pressed="${!faqat}">Hamma shaxslar</button>
            <button type="button" data-faqat="1" aria-pressed="${faqat}">Faqat hukmdorlar</button>
          </div>
          <div class="guruh" role="group" aria-label="Ko‘rinish">
            <button type="button" data-kor="daraxt" aria-pressed="${korinish === "daraxt"}">Daraxt</button>
            <button type="button" data-kor="royxat" aria-pressed="${korinish === "royxat"}">Ro‘yxat</button>
          </div>`}
          <a class="tugma asosiy" href="#/mashq/${s.id}">Mashq qilish</a>
        </div>
      </section>
      <div class="ish-joyi"></div>`;
    H = { s, faqat, korinish: rahbar ? "lavozim" : korinish, joy: el.querySelector(".ish-joyi"), tanlangan: null };
    el.querySelectorAll("[data-faqat]").forEach((b) => (b.onclick = () => { H.faqat = b.dataset.faqat === "1"; saqla("faqat", H.faqat); tugmalar(el); chiz(); }));
    el.querySelectorAll("[data-kor]").forEach((b) => (b.onclick = () => { H.korinish = b.dataset.kor; saqla("korinish", H.korinish); tugmalar(el); chiz(); }));
    chiz();
  }
  function tugmalar(el) {
    el.querySelectorAll("[data-faqat]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.faqat === "1") === H.faqat)));
    el.querySelectorAll("[data-kor]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kor === H.korinish)));
  }
  const ochish = (id) => { location.hash = `#/s/${H.s.id}/${id}`; };

  function chiz() {
    const { s } = H;
    H.lay = joylash(s, H.faqat);
    if (H.korinish === "royxat") return chizRoyxat();
    if (H.korinish === "lavozim") return chizLavozim();
    H.joy.innerHTML = `
      <div class="daraxt-oyna">
        <svg aria-label="${h(s.nomi)} shajarasi"><g class="sahna">${svgIchi(s, H.lay)}</g></svg>
        <div class="belgilar">
          <span><svg viewBox="0 0 26 8"><path d="M0 4H26" class="chiziq"/></svg>darslikdagi bog‘lanish</span>
          <span><svg viewBox="0 0 26 8"><path d="M1 4H26" class="chiziq tashqi"/></svg>darslikda yo‘q <span class="yulduz-izoh">*</span></span>
          <span>① – taxtga chiqish tartibi</span>
        </div>
        <div class="masshtab">
          <button type="button" data-z="1.25" aria-label="Kattalashtirish">+</button>
          <button type="button" data-z="0.8" aria-label="Kichiklashtirish">−</button>
          <button type="button" data-z="0" aria-label="Butun daraxtni ko‘rsatish" title="Butun daraxt">⤢</button>
        </div>
      </div>`;
    const oyna = H.joy.querySelector(".daraxt-oyna");
    const svg = oyna.querySelector("svg");
    const sahna = svg.querySelector(".sahna");
    const v = (H.v = { k: 1, tx: 0, ty: 0, sahna, oyna });
    const qoy = () => sahna.setAttribute("transform", `translate(${v.tx},${v.ty}) scale(${v.k})`);
    v.qoy = qoy;
    const sigdir = () => {
      const r = oyna.getBoundingClientRect();
      const k = Math.min((r.width - 40) / H.lay.en, (r.height - 60) / H.lay.boy, 1.1);
      if (k >= 0.5) { v.k = k; v.tx = (r.width - H.lay.en * k) / 2; v.ty = 24; }
      else {
        // butun daraxt sig'masa – asoschiga (birinchi taxtga chiqqan hukmdorga) qaratamiz
        v.k = Math.max(0.62, Math.min(0.85, r.width / 900));
        const hukm = H.lay.tugunlar.filter((n) => n.p.hukmdor);
        const asos = hukm.sort((a, b) => Math.min(...a.p.taxt.map((t) => t.yildan)) - Math.min(...b.p.taxt.map((t) => t.yildan)) || a.d - b.d)[0] || H.lay.tugunlar[0];
        v.tx = r.width / 2 - asos.x * v.k;
        v.ty = Math.min(24, 24 + (HH + GY) * v.k - asos.y * v.k);
      }
      qoy();
    };
    v.sigdir = sigdir;
    sigdir();
    const zoom = (f, mx, my) => {
      const k2 = Math.min(2.4, Math.max(0.18, v.k * f));
      v.tx = mx - (mx - v.tx) * (k2 / v.k); v.ty = my - (my - v.ty) * (k2 / v.k); v.k = k2; qoy();
    };
    oyna.querySelectorAll("[data-z]").forEach((b) => (b.onclick = () => {
      const r = oyna.getBoundingClientRect();
      +b.dataset.z ? zoom(+b.dataset.z, r.width / 2, r.height / 2) : sigdir();
    }));
    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const r = oyna.getBoundingClientRect();
      zoom(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    // surish va qisish
    const nuqtalar = new Map();
    let bosh = null;
    svg.addEventListener("pointerdown", (e) => {
      nuqtalar.set(e.pointerId, { x: e.clientX, y: e.clientY });
      svg.setPointerCapture(e.pointerId);
      bosh = { x: e.clientX, y: e.clientY, tx: v.tx, ty: v.ty, k: v.k, surildi: false, tugun: e.target.closest(".tugun"), d: null };
      if (nuqtalar.size === 2) {
        const [a, b] = [...nuqtalar.values()];
        bosh.d = Math.hypot(a.x - b.x, a.y - b.y); bosh.m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      }
    });
    svg.addEventListener("pointermove", (e) => {
      if (!nuqtalar.has(e.pointerId) || !bosh) return;
      nuqtalar.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = oyna.getBoundingClientRect();
      if (nuqtalar.size === 2 && bosh.d) {
        const [a, b] = [...nuqtalar.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const k2 = Math.min(2.4, Math.max(0.18, bosh.k * (d / bosh.d)));
        const mx = bosh.m.x - r.left, my = bosh.m.y - r.top;
        v.tx = mx - (mx - bosh.tx) * (k2 / bosh.k); v.ty = my - (my - bosh.ty) * (k2 / bosh.k); v.k = k2;
        bosh.surildi = true; qoy(); return;
      }
      const dx = e.clientX - bosh.x, dy = e.clientY - bosh.y;
      if (Math.hypot(dx, dy) > 5) { bosh.surildi = true; oyna.classList.add("surilmoqda"); }
      if (bosh.surildi) { v.tx = bosh.tx + dx; v.ty = bosh.ty + dy; qoy(); }
    });
    const tugat = (e) => {
      if (!nuqtalar.has(e.pointerId)) return;
      nuqtalar.delete(e.pointerId);
      oyna.classList.remove("surilmoqda");
      if (bosh && !bosh.surildi && bosh.tugun && e.type === "pointerup") ochish(bosh.tugun.dataset.id);
      if (!nuqtalar.size) bosh = null;
      else { const [a] = [...nuqtalar.values()]; bosh = { x: a.x, y: a.y, tx: v.tx, ty: v.ty, k: v.k, surildi: true }; }
    };
    svg.addEventListener("pointerup", tugat);
    svg.addEventListener("pointercancel", tugat);
    svg.addEventListener("keydown", (e) => {
      const t = e.target.closest(".tugun");
      if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ochish(t.dataset.id); }
    });
    belgila(false);
  }

  function chizRoyxat() {
    const { s, lay } = H;
    const ildizlar = lay.tugunlar.filter((n) => n.d === 0).sort((a, b) => a.x - b.x).map((n) => n.p);
    const band = (p) => {
      const nishon = (p.taxt || []).map((t) => `<i class="b${s.taxtMap.get(t.t).rang}" title="${h(s.taxtMap.get(t.t).nomi)}">${t.tartib}</i>`).join("");
      const yillar = p.hukmdor ? taxtOraliq(p) : umr(p);
      const ch = lay.bolalar(p);
      return `<li><button type="button" data-id="${p.id}" class="${p.hukmdor ? "" : "oddiy-shaxs"}">
          <span class="nishonlar">${nishon}</span><span class="ism">${h(p.ism)}${p.tashqi?.shaxs || p.tashqi?.ota ? ` <span class="yulduz-izoh">*</span>` : ""}</span>
          <span class="yil">${yillar}</span></button>
        ${ch.length ? `<ul>${ch.map(band).join("")}</ul>` : ""}</li>`;
    };
    H.joy.innerHTML = `<div class="ichma"><ul>${ildizlar.map(band).join("")}</ul></div>
      <p class="izohlar-qator" style="margin-top:12px"><span>Raqam – taxtga chiqish tartibi</span><span><span class="yulduz-izoh">*</span> – darslikda yo‘q bog‘lanish</span></p>`;
    H.joy.querySelectorAll("button[data-id]").forEach((b) => (b.onclick = () => ochish(b.dataset.id)));
    belgila(false);
  }

  // sulola bo'lmagan ro'yxat (rahbarlar): lavozim bo'yicha, yil tartibida
  function chizLavozim() {
    const { s } = H;
    const { taxtYil } = window.Shajara;
    H.joy.innerHTML = `<div class="ichma lavozimlar">${s.taxtlar
      .map((t) => {
        const bandlar = [];
        s.shaxslar.forEach((p) => (p.taxt || []).forEach((x) => x.t === t.id && bandlar.push({ p, x })));
        if (!bandlar.length) return "";
        bandlar.sort((a, b) => a.x.tartib - b.x.tartib);
        return `<h2><i class="b${t.rang}"></i>${h(t.nomi)}</h2><ul>${bandlar
          .map(({ p, x }) => `<li><button type="button" data-id="${p.id}"><span class="nishonlar"><i class="b${t.rang}">${x.tartib}</i></span><span class="ism">${h(p.ism)}${x.tashqi ? ` <span class="yulduz-izoh">*</span>` : ""}</span><span class="yil">${taxtYil(x)}</span></button></li>`)
          .join("")}</ul>`;
      })
      .join("")}</div>
      <p class="izohlar-qator" style="margin-top:12px"><span>Raqam – shu ro‘yxatdagi o‘rni</span><span><span class="yulduz-izoh">*</span> – yili darslikda yo‘q</span></p>`;
    H.joy.querySelectorAll("button[data-id]").forEach((b) => (b.onclick = () => ochish(b.dataset.id)));
    belgila(false);
  }

  // tanlangan shaxs va uning ota-bobolari yo'lini ajratish
  function belgila(markazla) {
    if (!H) return;
    const id = H.tanlangan;
    const s = H.s;
    const yol = new Set();
    for (let x = id && s.map.get(id); x; x = s.map.get(x.ota) || s.map.get(x.ona)) yol.add(x.id);
    if (H.korinish !== "daraxt") {
      H.joy.querySelectorAll("button[data-id]").forEach((b) => b.classList.toggle("tanlangan", b.dataset.id === id));
      if (markazla && id) H.joy.querySelector(`button[data-id="${id}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    H.joy.querySelectorAll(".tugun").forEach((g) => {
      g.classList.toggle("tanlangan", g.dataset.id === id);
      g.classList.toggle("yolda", yol.has(g.dataset.id) && g.dataset.id !== id);
    });
    H.joy.querySelectorAll(".chiziq[data-bola]").forEach((c) => c.classList.toggle("yol", yol.has(c.dataset.bola) && c.dataset.bola !== [...yol].at(-1)));
    const n = id && H.lay.byId.get(id);
    if (markazla && n && H.v) {
      const r = H.v.oyna.getBoundingClientRect();
      const sx = n.x * H.v.k + H.v.tx, sy = (n.y + n.h / 2) * H.v.k + H.v.ty;
      const ong = innerWidth > 700 && !document.getElementById("kartochka").hidden ? 400 : 0;
      if (sx < 40 || sx > r.width - 40 - ong || sy < 40 || sy > r.height - 40) {
        H.v.tx += (r.width - ong) / 2 - sx; H.v.ty += r.height / 2 - sy; H.v.qoy();
      }
    }
  }
  function tanla(id) {
    if (!H) return;
    if (id && !H.s.map.has(id)) id = null;
    // daraxtda ko'rinmaydigan shaxs (masalan, faqat hukmdorlar rejimida yashiringan) tanlansa, hammasini ko'rsatamiz
    if (id && !H.lay.byId.has(id) && H.faqat && !H.s.map.get(id).ayol) {
      H.faqat = false; saqla("faqat", false); tugmalar(document); chiz();
    }
    H.tanlangan = id;
    belgila(true);
  }

  return { sahifa, tanla, joylash, svgIchi, W, HH, HO };
})();
