/* Vaqt chizig'i: har sulola – taxtlari bo'yicha yo'laklar, har hukmronlik – bitta bo'lak. */
window.Vaqt = (() => {
  const { h, yil, oraliq, saqla, oqi, kartochka, DAVRLAR } = window.Shajara;
  const QATOR = 24, OQ = 30;

  function sahifa(el, hammasi, boshYil) {
    document.title = "Vaqt chizig‘i – sulolalar shajarasi";
    const davrlar = DAVRLAR.filter((d) => hammasi.some((s) => s.davr === d.id));
    let davr = oqi("vaqt-davr", "hammasi");
    if (davr !== "hammasi" && !davrlar.some((d) => d.id === davr)) davr = "hammasi";
    let k = oqi("vaqt-k", 3);
    let tanYil = boshYil ?? null;

    el.innerHTML = `
      <section class="vaqt-bosh">
        <h1>Vaqt chizig‘i</h1>
        <p>Bir vaqtda qaysi sulolalar hukm surganini solishtiring. Bo‘lakni bosing – hukmdor kartochkasi ochiladi; yil o‘qini bosing – shu yildagi hukmdorlar chiqadi.</p>
        <div class="vaqt-asbob">
          <div class="guruh" role="group" aria-label="Davr">
            <button type="button" data-davr="hammasi">Hammasi</button>
            ${davrlar.map((d) => `<button type="button" data-davr="${d.id}">${h(d.nomi)}</button>`).join("")}
          </div>
          <label>Masshtab <input type="range" min="1" max="14" step="0.5" value="${k}" aria-label="Masshtab"></label>
          <label>Yil <input type="number" step="1" placeholder="masalan 1450" value="${tanYil ?? ""}"></label>
        </div>
      </section>
      <div class="vaqt-oyna"><div class="vaqt-nomlar"></div><div class="vaqt-surma"></div></div>
      <div class="shu-yili" hidden></div>`;
    const nomlar = el.querySelector(".vaqt-nomlar");
    const surma = el.querySelector(".vaqt-surma");
    const shuYili = el.querySelector(".shu-yili");
    const yilInput = el.querySelector('input[type="number"]');

    let chegaralar = null;
    function chiz(saqlaSurish) {
      el.querySelectorAll("[data-davr]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.davr === davr)));
      const tanlangan = hammasi.filter((s) => davr === "hammasi" || s.davr === davr).sort((a, b) => a.yillar[0] - b.yillar[0]);
      if (!tanlangan.length) { surma.innerHTML = ""; nomlar.innerHTML = ""; return; }
      const y0 = Math.floor((Math.min(...tanlangan.map((s) => s.yillar[0])) - 10) / 10) * 10;
      const y1 = Math.ceil((Math.max(...tanlangan.map((s) => s.yillar[1])) + 10) / 10) * 10;
      chegaralar = { y0, y1 };
      const X = (y) => (y - y0) * k;
      const en = X(y1) + 20;

      // yo'laklar
      const yolaklar = [];
      for (const s of tanlangan) {
        s.taxtlar.forEach((t, ti) => {
          const bolaklar = [];
          s.shaxslar.forEach((p) => (p.taxt || []).forEach((x) => x.t === t.id && bolaklar.push({ s, p, x, t })));
          if (!bolaklar.length) return;
          bolaklar.sort((a, b) => a.x.yildan - b.x.yildan);
          const qatorOxiri = [];
          for (const b of bolaklar) {
            const bosh = X(b.x.yildan), oxir = Math.max(X(b.x.yilgacha ?? b.x.yildan), bosh + 4);
            let q = qatorOxiri.findIndex((o) => o <= bosh + 0.5);
            if (q < 0) { q = qatorOxiri.length; qatorOxiri.push(0); }
            qatorOxiri[q] = oxir;
            Object.assign(b, { q, bosh, oxir });
          }
          yolaklar.push({ s, t, birinchi: ti === 0 || !yolaklar.some((y) => y.s === s), bolaklar, qatorlar: qatorOxiri.length });
        });
      }
      let y = OQ;
      for (const l of yolaklar) { l.y = y; l.bal = l.qatorlar * QATOR + 10; y += l.bal; }
      const boy = y + 6;

      // o'q
      const qadam = k >= 7 ? 10 : k >= 3.5 ? 25 : k >= 1.6 ? 50 : 100;
      const katta = qadam <= 25 ? 50 : 100;
      let oq = "";
      for (let t = Math.ceil(y0 / qadam) * qadam; t <= y1; t += qadam) {
        const kat = t % katta === 0;
        oq += `<line class="oq-chiziq" x1="${X(t)}" x2="${X(t)}" y1="${kat ? 18 : 24}" y2="${boy}" stroke-width="${kat ? 1 : 0.5}"/>`;
        if (kat || qadam >= 50) oq += `<text class="oq-yozuv" x="${X(t) + 3}" y="14">${t < 0 ? "mil. avv. " + -t : t}</text>`;
      }
      const bolakSvg = yolaklar
        .map((l) =>
          l.bolaklar
            .map((b) => {
              const by = l.y + 5 + b.q * QATOR, en2 = b.oxir - b.bosh;
              const nom = b.p.ism.replace(/ Mirzo$/, "");
              const yoz = en2 > nom.length * 6.6 + 8 ? nom : en2 > 26 ? b.x.tartib + "" : "";
              return `<g class="bolak${b.x.tashqi ? " tashqi" : ""}" data-s="${b.s.id}" data-p="${b.p.id}" tabindex="0" role="button" aria-label="${h(b.p.ism)}, ${oraliq(b.x.yildan, b.x.yilgacha)}">
                <title>${h(b.p.ism)} — ${oraliq(b.x.yildan, b.x.yilgacha)}, ${h(b.t.nomi)}</title>
                <rect x="${b.bosh}" y="${by}" width="${en2}" height="${QATOR - 4}" rx="4" class="o${b.t.rang} s${b.t.rang}"/>
                ${yoz ? `<text x="${b.bosh + 4}" y="${by + 14.5}">${h(yoz)}</text>` : ""}</g>`;
            })
            .join(""),
        )
        .join("");
      const chegara = yolaklar.map((l) => `<line class="oq-chiziq" x1="0" x2="${en}" y1="${l.y + l.bal}" y2="${l.y + l.bal}"/>`).join("");
      const eskiSurish = surma.scrollLeft, eskiK = surma.dataset.k ? +surma.dataset.k : k;
      surma.innerHTML = `<svg width="${en}" height="${boy}" aria-label="Vaqt chizig‘i"><rect class="yil-maydon" x="0" y="0" width="${en}" height="${OQ}" fill="transparent" style="cursor:crosshair"/>${oq}${chegara}${bolakSvg}<g class="yil-belgi"></g></svg>`;
      surma.dataset.k = k;
      nomlar.innerHTML = `<div style="height:${OQ}px"></div>` + yolaklar
        .map((l) => `<div style="height:${l.bal}px" title="${h(l.s.nomi)} – ${h(l.t.nomi)}">${l.birinchi ? `<a href="#/s/${l.s.id}"><span class="nom">${h(l.s.nomi)}</span><small>${h(l.t.nomi)}</small></a>` : `<small>${h(l.t.nomi)}</small>`}</div>`)
        .join("");
      if (saqlaSurish) surma.scrollLeft = eskiSurish * (k / eskiK);
      const svg = surma.querySelector("svg");
      svg.addEventListener("click", (e) => {
        const b = e.target.closest(".bolak");
        if (b) return kartochka(b.dataset.s, b.dataset.p);
        const r = svg.getBoundingClientRect();
        if (e.clientY - r.top <= OQ + 4) yilQoy(Math.round(y0 + (e.clientX - r.left) / k));
      });
      svg.addEventListener("keydown", (e) => {
        const b = e.target.closest(".bolak");
        if (b && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); kartochka(b.dataset.s, b.dataset.p); }
      });
      yilChiz(tanlangan, X, boy);
      chiz.yolaklar = yolaklar;
    }

    function yilChiz(tanlangan, X, boy) {
      const g = surma.querySelector(".yil-belgi");
      if (tanYil === null || !g) { shuYili.hidden = true; if (g) g.innerHTML = ""; return; }
      g.innerHTML = `<line class="yil-chizigi" x1="${X(tanYil)}" x2="${X(tanYil)}" y1="20" y2="${boy}"/><text class="yil-yozuv" x="${X(tanYil) + 4}" y="28">${yil(tanYil)}</text>`;
      const royxat = [];
      for (const s of tanlangan) for (const p of s.shaxslar) for (const x of p.taxt || []) {
        if (x.yildan <= tanYil && (x.yilgacha ?? x.yildan) >= tanYil) royxat.push({ s, p, x });
      }
      shuYili.hidden = false;
      shuYili.innerHTML = `<h2>${yil(tanYil)}-yilda hukm surganlar</h2>${royxat.length
        ? `<ul>${royxat.map(({ s, p, x }) => `<li><a href="#/s/${s.id}/${p.id}">${h(p.ism)}</a> <small>${h(s.nomi)} · ${h(s.taxtMap.get(x.t).nomi)} · ${oraliq(x.yildan, x.yilgacha)}</small></li>`).join("")}</ul>`
        : `<p style="color:var(--xira)">Tanlangan sulolalarda bu yili hukmdor yo‘q.</p>`}`;
    }
    function yilQoy(v) {
      tanYil = Number.isFinite(v) ? v : null;
      yilInput.value = tanYil ?? "";
      history.replaceState(null, "", tanYil === null ? "#/vaqt" : `#/vaqt/${tanYil}`);
      chiz(true);
      if (tanYil !== null && chegaralar) {
        const x = (tanYil - chegaralar.y0) * k;
        if (x < surma.scrollLeft || x > surma.scrollLeft + surma.clientWidth) surma.scrollLeft = x - surma.clientWidth / 2;
      }
    }

    el.querySelectorAll("[data-davr]").forEach((b) => (b.onclick = () => { davr = b.dataset.davr; saqla("vaqt-davr", davr); chiz(); }));
    el.querySelector('input[type="range"]').oninput = (e) => { k = +e.target.value; saqla("vaqt-k", k); chiz(true); };
    yilInput.onchange = () => yilQoy(yilInput.value === "" ? NaN : Math.round(+yilInput.value));
    chiz();
    if (tanYil !== null) yilQoy(tanYil);
  }
  return { sahifa };
})();
