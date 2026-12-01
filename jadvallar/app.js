(() => {
  "use strict";

  const ilova = document.querySelector("#ilova");
  const davrlar = {
    qadimgi: "Qadimgi davr",
    "ilk-orta": "Temuriylargacha bo‘lgan o‘rta asrlar",
    temuriy: "Amir Temur va temuriylar",
    xonliklar: "Xonliklar davri",
    mustamlaka: "Rossiya imperiyasi davri",
    sovet: "Sovet davri",
    mustaqillik: "Mustaqillik davri"
  };
  const sarlavha = "Qiyosiy Jadvallar va Matritsalar";
  const xavfsiz = (matn) => String(matn).replace(/[&<>"']/g, (belgi) => "&#" + belgi.charCodeAt(0) + ";");
  const variant = (qiymat, nom) => `<option value="${xavfsiz(qiymat)}">${xavfsiz(nom)}</option>`;
  const yoq = "Jadval topilmadi.";
  const jadvalManzili = (id) => `#/${id}`;
  const mashqManzili = (id, tur) => `#/${id}/mashq/${tur}`;
  const manbalar = (qator) => [qator, ...(qator.qoshimcha ?? [])];
  const manba = (qator) => `<div class="manbalar">${manbalar(qator).map(({ sinf, bet, mavzu }) => {
    const [, raqam] = mavzu.split("-");
    const fayl = String(bet).padStart(3, "0");
    return `<span class="manba">
      <a href="../data-raw/${sinf}/${fayl}.txt">${sinf}-sinf, ${bet}-bet</a>
      <a href="../testlar/index.html#/${sinf}/${raqam}" aria-label="${sinf}-sinf, ${raqam}-mavzu testi">${raqam}-mavzu testi</a>
    </span>`;
  }).join("")}</div>`;
  const normal = (s) => String(s).toLocaleLowerCase("uz").normalize("NFKC").replace(/['‘’ʻʼ`]/g, "").trim();

  function bosh() {
    const jami = jadvallar.reduce((son, j) => son + j.qatorlar.length, 0);
    ilova.innerHTML = `<header class="bosh-sarlavha">
      <h1>${sarlavha}</h1>
      <p>6–11-sinf O‘zbekiston tarixi darsliklari asosida. ${jadvallar.length} ta jadvalda ${jami} ta qatorni o‘rganing, solishtiring va mashq qiling.</p>
    </header>
    <div class="kartalar matritsalar">${jadvallar.map((j) => `<a class="karta" href="${jadvalManzili(j.id)}">
      <h2>${xavfsiz(j.nomi)}</h2><span class="mayda">${j.qatorlar.length} qator</span>
    </a>`).join("")}</div>`;
  }

  function jadvalSahifasi(j) {
    const ustunlar = [...j.ustunlar, "Sinf, bet va mavzu"];
    const sinflar = [...new Set(j.qatorlar.flatMap((q) => manbalar(q).map((m) => m.sinf)))].sort((a, b) => a - b);
    const tanlangan = new Set();
    const ochilgan = new Set();
    const indeks = new Map(j.qatorlar.map((q, i) => [q.id, i + 1]));
    let yonma = false;
    ilova.innerHTML = `<header class="sulola-bosh">
      <a class="orqaga" href="#/">Barcha jadvallar</a>
      <h1>${xavfsiz(j.nomi)}</h1>
      <div class="asboblar"><a class="tugma asosiy" href="${mashqManzili(j.id, "katak")}">Mashq boshlash</a></div>
    </header>
    <section class="j-panel" aria-label="Jadval asboblari">
      <div class="filtrlar">
        <label>Qidiruv<input id="qidir" type="search" placeholder="Jadvaldan qidiring…" autocomplete="off"></label>
        <label>Sinf<select id="sinf">${variant("", "Barcha sinflar")}${sinflar.map((s) => variant(s, s + "-sinf")).join("")}</select></label>
        <label>Davr<select id="davr">${variant("", "Barcha davrlar")}${Object.entries(davrlar).filter(([d]) => j.qatorlar.some((q) => q.davr === d)).map(([d, nom]) => variant(d, nom)).join("")}</select></label>
        <label>Ustunni yashirish (O‘zini sinash)<select id="ustun">${variant("", "Ustun tanlang")}${ustunlar.map((nom, i) => variant(i, nom)).join("")}</select></label>
      </div>
      <div class="j-amallar">
        <button type="button" class="tugma" id="solishtir" aria-pressed="false" disabled>Yonma-yon solishtirish</button>
        <button type="button" class="tugma" id="tozala" disabled>Belgilarni tozalash</button>
        <span id="tanlov-soni" class="j-xolat" role="status"></span>
      </div>
    </section>
    <p id="jadval-xolat" class="j-xolat" role="status"></p>
    <div class="jadval-oyna" tabindex="0" role="region" aria-label="Qiyosiy jadval" id="jadval-oyna"></div>`;

    const qidir = ilova.querySelector("#qidir");
    const sinf = ilova.querySelector("#sinf");
    const davr = ilova.querySelector("#davr");
    const ustun = ilova.querySelector("#ustun");
    const solishtir = ilova.querySelector("#solishtir");
    const tozala = ilova.querySelector("#tozala");
    const xolat = ilova.querySelector("#jadval-xolat");
    const tanlovSoni = ilova.querySelector("#tanlov-soni");
    const oyna = ilova.querySelector("#jadval-oyna");
    const qatorlar = new Map(j.qatorlar.map((q) => [q.id, q]));
    const qidiruv = new Map(j.qatorlar.map((q) => {
      const qismlar = [q.nomi, ...q.kataklar, davrlar[q.davr], ...manbalar(q).map((m) => `${m.sinf}-sinf ${m.bet}-bet ${m.mavzu}`)];
      return [q.id, normal(qismlar.join(" "))];
    }));
    const yashirin = (i) => ustun.value !== "" && Number(ustun.value) === i;
    const javob = (q, i) => i === ustunlar.length - 1 ? manba(q) : xavfsiz(i === 0 ? q.nomi : q.kataklar[i - 1]);
    const katak = (q, i) => yashirin(i) ? `<button type="button" class="tugma katak-tugma"
      data-och="${q.id}" data-indeks="${i}" aria-expanded="${ochilgan.has(q.id)}"
      aria-label="${indeks.get(q.id)}-qator, ${xavfsiz(ustunlar[i])} katagi">${ochilgan.has(q.id) ? "Yopish" : "[ ? ]"}</button>
      <div${ochilgan.has(q.id) ? "" : " hidden"}>${ochilgan.has(q.id) ? javob(q, i) : ""}</div>` : javob(q, i);

    function tanlovHolati() {
      solishtir.disabled = tanlangan.size < 2;
      tozala.disabled = tanlangan.size === 0;
      solishtir.textContent = yonma ? "To‘liq jadvalga qaytish" : "Yonma-yon solishtirish";
      solishtir.setAttribute("aria-pressed", yonma);
      tanlovSoni.textContent = tanlangan.size ? `${tanlangan.size} ta belgilandi · ko‘pi bilan 4 ta`
        : "Solishtirish uchun 2–4 ta qatorni belgilang.";
      for (const belgi of oyna.querySelectorAll("input[data-qator]")) {
        belgi.disabled = tanlangan.size === 4 && !belgi.checked;
      }
    }

    function chiz() {
      qidir.disabled = sinf.disabled = davr.disabled = yonma;
      if (yonma) {
        const tanlov = [...tanlangan].map((id) => qatorlar.get(id));
        xolat.textContent = `${tanlov.length} ta qator yonma-yon`;
        oyna.innerHTML = `<table class="yonma"><thead><tr><th scope="col">Ustun</th>${tanlov.map((q) =>
          `<th scope="col">${yashirin(0) ? indeks.get(q.id) + "-qator" : xavfsiz(q.nomi)}</th>`).join("")}</tr></thead>
          <tbody>${ustunlar.map((nom, i) => `<tr><th scope="row">${xavfsiz(nom)}</th>${tanlov.map((q) =>
            `<td>${katak(q, i)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      } else {
        const sozlar = normal(qidir.value).split(/\s+/).filter(Boolean);
        const mos = j.qatorlar.filter((q) => sozlar.every((s) => qidiruv.get(q.id).includes(s)) &&
          (!sinf.value || manbalar(q).some((m) => m.sinf === Number(sinf.value))) && (!davr.value || q.davr === davr.value));
        xolat.textContent = `${mos.length} / ${j.qatorlar.length} qator`;
        oyna.innerHTML = mos.length ? `<table class="j-asos"><thead><tr><th class="belgi" scope="col">Tanlash</th>
          ${ustunlar.map((nom) => `<th scope="col">${xavfsiz(nom)}</th>`).join("")}</tr></thead>
          <tbody>${mos.map((q) => `<tr data-tanlangan="${tanlangan.has(q.id)}">
            <td class="belgi"><input type="checkbox" data-qator="${q.id}" aria-label="${indeks.get(q.id)}-qatorni solishtirishga belgilash"${tanlangan.has(q.id) ? " checked" : ""}></td>
            <th scope="row">${katak(q, 0)}</th>${ustunlar.slice(1).map((_, i) => `<td>${katak(q, i + 1)}</td>`).join("")}
          </tr>`).join("")}</tbody></table>` : `<p class="xabar">Filtrlarga mos qator topilmadi.</p>`;
      }
      tanlovHolati();
    }

    qidir.addEventListener("input", chiz);
    sinf.addEventListener("change", chiz);
    davr.addEventListener("change", chiz);
    ustun.addEventListener("change", () => { ochilgan.clear(); chiz(); });
    solishtir.addEventListener("click", () => { yonma = !yonma; chiz(); oyna.scrollTo(0, 0); });
    tozala.addEventListener("click", () => {
      tanlangan.clear();
      yonma = false;
      chiz();
      qidir.focus();
    });
    oyna.addEventListener("change", (e) => {
      const { qator } = e.target.dataset;
      if (!qator) return;
      if (e.target.checked) tanlangan.add(qator);
      else tanlangan.delete(qator);
      e.target.closest("tr").dataset.tanlangan = e.target.checked;
      tanlovHolati();
    });
    oyna.addEventListener("click", (e) => {
      const tugma = e.target.closest("[data-och]");
      if (!tugma) return;
      const id = tugma.dataset.och;
      const och = !ochilgan.has(id);
      if (och) ochilgan.add(id);
      else ochilgan.delete(id);
      tugma.setAttribute("aria-expanded", och);
      tugma.textContent = och ? "Yopish" : "[ ? ]";
      const joy = tugma.nextElementSibling;
      joy.hidden = !och;
      joy.innerHTML = och ? javob(qatorlar.get(id), Number(tugma.dataset.indeks)) : "";
    });
    chiz();
  }

  function marshrut(fokus) {
    const [id, sahifa, tur, ortiqcha] = location.hash.replace(/^#\/?/, "").split("/");
    const j = jadvallar.find((jadval) => jadval.id === id);
    document.title = j ? `${j.nomi} · Qiyosiy jadvallar` : sarlavha;
    if (location.hash === "#ilova") {
      ilova.focus();
      return;
    }
    if (!id) bosh();
    else if (j && sahifa === "mashq" && Object.hasOwn(JadvalMashq.turlar, tur) && !ortiqcha) {
      ilova.innerHTML = `<header class="sulola-bosh">
        <a class="orqaga" href="${jadvalManzili(id)}">Jadvalga qaytish</a><h1>${xavfsiz(j.nomi)}</h1>
      </header>
      <nav class="asboblar mashq-nav" aria-label="Mashq turlari">${Object.entries(JadvalMashq.turlar).map(([t, nomi]) =>
        `<a class="tugma${t === tur ? " asosiy" : ""}" href="${mashqManzili(id, t)}"${t === tur ? ' aria-current="page"' : ""}>${nomi}</a>`).join("")}</nav>
      <section class="mashq-panel" id="mashq"></section>`;
      JadvalMashq.boshla(ilova.querySelector("#mashq"), tur, j, jadvallar, { davrlar, manba, xavfsiz });
    } else if (j && !sahifa) jadvalSahifasi(j);
    else ilova.innerHTML = `<p class="xabar">${yoq} <a href="#/">Barcha jadvallar</a></p>`;
    if (fokus) {
      window.scrollTo(0, 0);
      ilova.focus({ preventScroll: true });
    }
  }

  document.querySelector(".otish").addEventListener("click", (e) => {
    e.preventDefault();
    ilova.focus();
  });
  window.addEventListener("hashchange", () => marshrut(true));
  marshrut(false);
})();
