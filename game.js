// ============================================================
//  Spilmotor til "vælg-selv-eventyr"
//  Historien ligger i story.js (window.STORY). Denne fil viser
//  afsnit, håndterer valg og holder styr på eventyrarket.
// ============================================================

(function () {
  "use strict";

  const STORY = window.STORY;
  const bog = document.getElementById("bog");
  const ark = document.getElementById("ark");
  // Gemte spil og opdagelser hedder det samme på begge sprog
  const NAVN = STORY.titel;

  // ---------- Sprog ----------
  //  Dansk eller engelsk. Valget huskes; første gang følger det browseren.
  let SPROG = (() => {
    try {
      const s = localStorage.getItem("eventyr-sprog");
      if (s === "da" || s === "en") return s;
    } catch (e) { /* ignorer */ }
    return (navigator.language || "da").toLowerCase().startsWith("da") ? "da" : "en";
  })();
  const erTekst = (x) => x && typeof x === "object" && !Array.isArray(x) && ("da" in x || "en" in x);
  // t({ da, en }) → teksten på det valgte sprog. Almindelige strenge returneres uændret.
  const t = (x) => (erTekst(x) ? (x[SPROG] ?? x.da) : x);
  const u = (noegle, ...args) => {
    const v = window.UI[SPROG][noegle];
    return typeof v === "function" ? v(...args) : v;
  };
  const statNavn = (stat) => window.UI[SPROG].stat[stat] || stat;
  // Ting og følgesvende har deres danske navn som id
  const tingNavn = (id) => t((STORY.genstande || {})[id]?.navn) || id;
  const foelgeNavn = (id) => t((STORY.foelgesvende || {})[id]?.navn) || id;

  // Lægger den engelske tekst (story-en.js) oven på den danske, så alle
  // tekster bliver til { da, en }.
  (function fletEngelsk() {
    const E = window.STORY_EN || {};
    const par = (da, en) => (en == null || erTekst(da) ? da : { da, en });
    STORY.titel = par(STORY.titel, E.titel);
    STORY.undertitel = par(STORY.undertitel, E.undertitel);
    STORY.intro = par(STORY.intro, E.intro);
    (STORY.kapitler || []).forEach((k, i) => (k.titel = par(k.titel, E.kapitler?.[i])));
    STORY.genstande = STORY.genstande || {};
    for (const [id, en] of Object.entries(E.genstande || {})) {
      const g = (STORY.genstande[id] = STORY.genstande[id] || {});
      g.navn = par(id, en.navn);
      g.tekst = par(g.tekst, en.tekst);
    }
    for (const [id, f] of Object.entries(STORY.foelgesvende || {})) {
      const en = (E.foelgesvende || {})[id] || {};
      f.navn = par(id, en.navn);
      f.tekst = par(f.tekst, en.tekst);
      f.handling = par(f.handling, en.handling);
    }
    for (const s of STORY.kort?.steder || []) s.navn = par(s.navn, E.steder?.[s.id]);
    for (const p of STORY.praestationer || []) {
      const en = (E.praestationer || {})[p.id] || {};
      p.titel = par(p.titel, en.titel);
      p.tekst = par(p.tekst, en.tekst);
    }
    for (const [id, a] of Object.entries(STORY.afsnit)) {
      const en = (E.afsnit || {})[id];
      if (!en) continue;
      for (const k of ["tekst", "kapitel", "billedtekst", "slutnavn"]) if (a[k] != null) a[k] = par(a[k], en[k]);
      (a.valg || []).forEach((v, i) => (v.tekst = par(v.tekst, en.valg?.[i])));
      [].concat(a.kamp || []).forEach((f, i) => (f.navn = par(f.navn, en.kamp?.[i])));
      if (a.flygt?.tekst) a.flygt.tekst = par(a.flygt.tekst, en.flygt);
      if (a.fortsaet?.tekst) a.fortsaet.tekst = par(a.fortsaet.tekst, en.fortsaet);
      (a.ekstra || []).forEach((x, i) => (x.tekst = par(x.tekst, en.ekstra?.[i])));
      (a.varianter || []).forEach((v, i) => {
        const ev = en.varianter?.[i];
        v.tekst = par(v.tekst, typeof ev === "object" ? ev?.tekst : ev);
        if (v.billedtekst) v.billedtekst = par(v.billedtekst, ev?.billedtekst);
      });
    }
  })();

  // Spillerens tilstand
  let spiller = null;
  let aktueltAfsnit = null;
  let kampVundet = false;

  // ---------- Gem / hent (localStorage) ----------
  //  Gemmer spillerens ark, hvilket afsnit man står i, og om afsnittets
  //  kamp allerede er vundet. Gemmes ved hvert afsnit og hver ændring
  //  af stats, så man ikke kan genindlæse sig ud af et dårligt slag.
  const GEMNOEGLE = "eventyr-gem:" + NAVN;

  function gem() {
    if (!spiller || aktueltAfsnit == null) return;
    try {
      localStorage.setItem(GEMNOEGLE, JSON.stringify({ version: 1, afsnit: aktueltAfsnit, kampVundet, spiller, stemning: document.body.dataset.stemning || "" }));
    } catch (e) { /* privat vindue o.l. – spillet virker bare uden gem */ }
  }

  function hentGemt() {
    try {
      const data = JSON.parse(localStorage.getItem(GEMNOEGLE));
      if (data && data.version === 1 && data.spiller && STORY.afsnit[data.afsnit]) {
        // ting, der har skiftet navn siden spillet blev gemt
        const NYE_NAVNE = { "Nissens løfte": "Koboldens løfte" };
        data.spiller.inventar = (data.spiller.inventar || []).map((t) => NYE_NAVNE[t] || t);
        data.spiller.foelge = data.spiller.foelge || [];
        data.spiller.minder = data.spiller.minder || [];
        // gemt før Karisma fandtes: giv en middel-værdi
        if (data.spiller.karisma == null) {
          data.spiller.karisma = 9;
          data.spiller.max.karisma = 9;
        }
        return data;
      }
    } catch (e) { /* ugyldigt eller utilgængeligt */ }
    return null;
  }

  function sletGemt() {
    try { localStorage.removeItem(GEMNOEGLE); } catch (e) { /* ignorer */ }
  }

  // ---------- Opdagelser (huskes på tværs af gennemspilninger) ----------
  //  Hvilke afsnit, slutninger og ting du nogensinde har fundet, hvor mange
  //  gange du er død, og hvilke præstationer du har låst op. Gemmes for sig,
  //  så de overlever "Start forfra" og nye eventyr.
  const OPDNOEGLE = "eventyr-opdagelser:" + NAVN;
  const ALLE_AFSNIT = Object.keys(STORY.afsnit).map(Number).sort((x, y) => x - y);
  const SLUTNINGER = () => [
    ...ALLE_AFSNIT.filter((n) => STORY.afsnit[n].slut).map((n) => ({
      id: String(n), navn: t(STORY.afsnit[n].slutnavn) || u("slutning", n), sejr: STORY.afsnit[n].slut === "sejr",
    })),
    { id: "udmattet", navn: u("udmattetNavn"), sejr: false },
  ];
  const opd = hentOpd();

  function hentOpd() {
    const tom = { afsnit: new Set(), slutninger: new Set(), ting: new Set(), praestationer: new Set(), doede: 0 };
    try {
      const d = JSON.parse(localStorage.getItem(OPDNOEGLE));
      if (d) {
        return {
          afsnit: new Set((d.afsnit || []).map(Number)), slutninger: new Set(d.slutninger || []),
          ting: new Set(d.ting || []), praestationer: new Set(d.praestationer || []), doede: d.doede || 0,
        };
      }
    } catch (e) { /* ugyldigt eller utilgængeligt */ }
    return tom;
  }

  function gemOpd() {
    try {
      localStorage.setItem(OPDNOEGLE, JSON.stringify({
        afsnit: [...opd.afsnit], slutninger: [...opd.slutninger], ting: [...opd.ting],
        praestationer: [...opd.praestationer], doede: opd.doede,
      }));
    } catch (e) { /* ignorer */ }
  }

  function opfyldt(p) {
    if (p.afsnit != null) return opd.afsnit.has(p.afsnit);
    if (p.nogenAfsnit) return p.nogenAfsnit.some((n) => opd.afsnit.has(n));
    if (p.ting) return opd.ting.has(p.ting);
    if (p.procent != null) return (opd.afsnit.size * 100) / ALLE_AFSNIT.length >= p.procent;
    if (p.slutninger != null) return opd.slutninger.size >= p.slutninger;
    if (p.doede != null) return opd.doede >= p.doede;
    return false;
  }

  // Registrér noget nyt og vis en lille besked ved nye slutninger og præstationer
  function noter({ afsnit, slut, ting, doed } = {}) {
    if (afsnit != null) opd.afsnit.add(Number(afsnit));
    if (ting) opd.ting.add(ting);
    if (doed) opd.doede++;
    if (slut != null && !opd.slutninger.has(String(slut))) {
      opd.slutninger.add(String(slut));
      const s = SLUTNINGER().find((x) => x.id === String(slut));
      if (s) toast(s.sejr ? u("nySlutSejr") : u("nySlutDoed"), s.navn);
    }
    for (const p of STORY.praestationer || []) {
      if (!opd.praestationer.has(p.id) && opfyldt(p)) {
        opd.praestationer.add(p.id);
        toast(u("praestation"), t(p.titel));
        Lyd.spil("held");
      }
    }
    gemOpd();
  }

  function toast(overskrift, tekst) {
    let holder = document.getElementById("toasts");
    if (!holder) {
      holder = el("div", { id: "toasts", "aria-live": "polite" });
      document.body.append(holder);
    }
    const tt = el("div", { class: "toast" }, el("strong", {}, overskrift), el("span", {}, tekst));
    holder.append(tt);
    setTimeout(() => tt.classList.add("vaek"), 4200);
    setTimeout(() => tt.remove(), 5000);
  }

  // ---------- Kortet ----------
  //  Tegnes ud fra STORY.kort. Et sted bliver synligt, når man har besøgt et af
  //  dets afsnit (i et hvilket som helst spil). Resten ligger i tåge.
  function stedFor(afsnit) {
    return (STORY.kort?.steder || []).find((x) => x.afsnit.includes(Number(afsnit))) || null;
  }

  function visKort() {
    const K = STORY.kort;
    if (!K) return;
    const B = K.bredde, H = K.hoejde;
    let frø = 11;
    const rnd = () => (frø = (frø * 16807) % 2147483647) / 2147483647;
    const sti = (pts) => "M" + pts.map(([x, y]) => `${x} ${y}`).join(" L") + "Z";
    const glat = (pts) => {
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        d += ` Q${x0} ${y0} ${(x0 + x1) / 2} ${(y0 + y1) / 2}`;
      }
      const [xs, ys] = pts[pts.length - 1];
      return d + ` T${xs} ${ys}`;
    };
    const inde = (pts, x, y) => {
      let ind = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ind = !ind;
      }
      return ind;
    };

    // landskab
    let ter = "";
    for (const tr of K.terraen) {
      if (tr.type === "sne") ter += `<path d="${sti(tr.punkter)}" fill="#eef3f6" stroke="#9fb3c2" stroke-width="2"/>`;
      if (tr.type === "hav") {
        ter += `<path d="${sti(tr.punkter)}" fill="#a9c4d4" stroke="#5f7f94" stroke-width="2.5"/>`;
        let boelger = "";
        for (let i = 0; i < 160 && boelger.length < 2600; i++) {
          const x = rnd() * B, y = rnd() * H;
          if (inde(tr.punkter, x, y) && inde(tr.punkter, x + 16, y)) boelger += `M${x.toFixed(0)} ${y.toFixed(0)} q4 -4 8 0 t8 0 `;
        }
        ter += `<path d="${boelger}" stroke="#5f7f94" stroke-width="1.4" fill="none" opacity=".7"/>`;
      }
      if (tr.type === "oe") ter += `<circle cx="${tr.x}" cy="${tr.y}" r="${tr.r}" fill="#c9c08f" stroke="#6b5536" stroke-width="2"/>`;
      if (tr.type === "flod") ter += `<path d="${glat(tr.punkter)}" fill="none" stroke="#7fa3bb" stroke-width="7" stroke-linecap="round"/><path d="${glat(tr.punkter)}" fill="none" stroke="#5f7f94" stroke-width="1.2" stroke-linecap="round"/>`;
      if (tr.type === "sump") ter += `<ellipse cx="${tr.x}" cy="${tr.y}" rx="${tr.r}" ry="${tr.r * 0.6}" fill="#7d8f6a" opacity=".6"/>`;
      if (tr.type === "bjerge") {
        for (let i = 0; i < tr.antal; i++) {
          const x = tr.x - tr.b / 2 + (tr.b * (i + 0.5)) / tr.antal + (rnd() - 0.5) * 18;
          const y = tr.y + (rnd() - 0.5) * 30;
          const h = 26 + rnd() * 22, w = h * 0.9;
          ter += `<path d="M${x - w / 2} ${y + h / 2} L${x} ${y - h / 2} L${x + w / 2} ${y + h / 2}Z" fill="${tr.sne ? "#dfe6ea" : "#a8987e"}" stroke="#4a3a2a" stroke-width="1.8"/>`;
          ter += `<path d="M${x} ${y - h / 2} L${x + w / 2} ${y + h / 2} L${x + w * 0.1} ${y + h / 2}Z" fill="#4a3a2a" opacity=".25"/>`;
          ter += `<path d="M${x - w * 0.18} ${y - h * 0.18} L${x} ${y - h / 2} L${x + w * 0.18} ${y - h * 0.18}" fill="#fff" stroke="none" opacity=".85"/>`;
        }
      }
      if (tr.type === "skov") {
        for (let i = 0; i < Math.round(tr.r / 2.2); i++) {
          const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * tr.r;
          const x = tr.x + Math.cos(a) * d, y = tr.y + Math.sin(a) * d * 0.6;
          ter += `<path d="M${x - 6} ${y + 6} L${x} ${y - 9} L${x + 6} ${y + 6}Z" fill="#4f7a3c" stroke="#2f4a2c" stroke-width="1"/>`;
        }
      }
      if (tr.type === "hede" || tr.type === "aske") {
        for (let i = 0; i < 40; i++) {
          const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * tr.r;
          ter += `<circle cx="${(tr.x + Math.cos(a) * d).toFixed(0)}" cy="${(tr.y + Math.sin(a) * d * 0.6).toFixed(0)}" r="${(1.5 + rnd() * 2).toFixed(1)}" fill="${tr.type === "hede" ? "#9a5a7a" : "#8a817a"}" opacity=".7"/>`;
        }
      }
    }

    // steder, veje og tåge
    const besoegt = (st) => st.afsnit.some((n) => opd.afsnit.has(n));
    const syn = new Set(K.steder.filter(besoegt).map((x) => x.id));
    const her = aktueltAfsnit != null ? stedFor(aktueltAfsnit) : null;
    const pos = Object.fromEntries(K.steder.map((x) => [x.id, x]));
    let veje = "";
    for (const [a, b] of K.veje) {
      if (!syn.has(a) || !syn.has(b)) continue;
      veje += `<path d="M${pos[a].x} ${pos[a].y} L${pos[b].x} ${pos[b].y}" stroke="#6b5536" stroke-width="2" stroke-dasharray="6 5" fill="none" opacity=".8"/>`;
    }
    let huller = "", markoerer = "";
    for (const st of K.steder) {
      if (!syn.has(st.id)) continue;
      huller += `<circle cx="${st.x}" cy="${st.y}" r="78" fill="black"/>`;
      const erHer = her && her.id === st.id;
      markoerer += `<g class="kortsted${erHer ? " her" : ""}">` +
        (erHer ? `<circle cx="${st.x}" cy="${st.y}" r="22" fill="none" stroke="#8b1e1e" stroke-width="3" class="puls"/>` : "") +
        `<circle cx="${st.x}" cy="${st.y}" r="15" fill="#f3e7c9" stroke="#2b1d0e" stroke-width="2"/>` +
        `<text x="${st.x}" y="${st.y + 5}" text-anchor="middle" font-size="15">${st.ikon}</text>` +
        `<text x="${st.x}" y="${st.y + 32}" text-anchor="middle" class="kortnavn">${t(st.navn)}</text></g>`;
    }
    const svg =
      `<svg viewBox="0 0 ${B} ${H}" class="kortsvg" role="img" aria-label="${u("kortAria")}">` +
      `<defs><filter id="kTaage" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>` +
      `<mask id="kMaske"><rect width="${B}" height="${H}" fill="white"/><g filter="url(#kTaage)">${huller}</g></mask>` +
      `<filter id="kPapir"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .3  0 0 0 .35 -.05"/></filter></defs>` +
      `<rect width="${B}" height="${H}" fill="#efe0bd"/>${ter}` +
      `<rect width="${B}" height="${H}" fill="#efe4c8" mask="url(#kMaske)" opacity=".93"/>` +
      `<rect width="${B}" height="${H}" filter="url(#kPapir)" opacity=".6"/>` +
      veje + markoerer +
      `<g transform="translate(${B - 58} ${H - 58})" class="kompas"><circle r="24" fill="#f3e7c9" stroke="#2b1d0e" stroke-width="1.5"/>` +
      `<path d="M0 -20 L5 0 L0 20 L-5 0Z" fill="#2b1d0e"/><path d="M0 -20 L5 0 L-5 0Z" fill="#8b1e1e"/><text y="-28" text-anchor="middle" class="kortnavn">N</text></g>` +
      `<rect x="3" y="3" width="${B - 6}" height="${H - 6}" fill="none" stroke="#2b1d0e" stroke-width="4"/></svg>`;

    const holder = el("div", { class: "kort-holder" });
    holder.innerHTML = svg;
    const dlg = el("dialog", { class: "opdagelser kort-dialog" },
      el("button", { class: "luk", type: "button", "aria-label": u("luk"), onclick: () => dlg.close() }, "✕"),
      el("h2", {}, u("kortTitel")),
      el("p", { class: "samlet" }, u("kortSamlet", syn.size, K.steder.length, her ? t(her.navn) : null)),
      holder,
      el("p", { class: "regel" }, u("kortRegel"))
    );
    dlg.addEventListener("close", () => dlg.remove());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    document.body.append(dlg);
    dlg.showModal();
  }

  function visOpdagelser() {
    const set = opd.afsnit.size;
    const pct = (n, i) => (i ? Math.round((n * 100) / i) : 0);
    const bar = (n, i) => el("div", { class: "bar" }, el("div", { class: "fyld", style: `width:${pct(n, i)}%` }));

    const kapitler = [...(STORY.kapitler || [{ titel: STORY.titel, start: STORY.start }])].sort((a, b) => a.start - b.start);
    const kapRaekker = kapitler.map((k, i) => {
      const slut = kapitler[i + 1] ? kapitler[i + 1].start : Infinity;
      const ids = ALLE_AFSNIT.filter((n) => n >= k.start && n < slut);
      const sete = ids.filter((n) => opd.afsnit.has(n)).length;
      return el("div", { class: "kaprad" },
        el("div", { class: "kaptitel" }, el("span", {}, t(k.titel)), el("span", {}, `${sete} / ${ids.length}`)), bar(sete, ids.length));
    });

    const alleSlut = SLUTNINGER();
    const slutListe = el("ul", { class: "slutliste" }, ...alleSlut.map((s) => {
      const fundet = opd.slutninger.has(s.id);
      return el("li", { class: fundet ? (s.sejr ? "sejr" : "doed") : "skjult" },
        el("span", { class: "ikon" }, fundet ? (s.sejr ? "✦" : "☠") : "?"), fundet ? s.navn : "???");
    }));

    const praest = STORY.praestationer || [];
    const praestListe = el("ul", { class: "praestliste" }, ...praest.map((p) => {
      const har = opd.praestationer.has(p.id);
      return el("li", { class: har ? "har" : "mangler" },
        el("span", { class: "ikon" }, har ? "🏆" : "🔒"),
        el("div", {}, el("strong", {}, t(p.titel)), el("span", {}, t(p.tekst))));
    }));

    const dlg = el("dialog", { class: "opdagelser" },
      el("button", { class: "luk", type: "button", "aria-label": u("luk"), onclick: () => dlg.close() }, "✕"),
      el("h2", {}, u("opdTitel")),
      el("p", { class: "samlet" }, u("opdSamlet", set, ALLE_AFSNIT.length, pct(set, ALLE_AFSNIT.length))),
      bar(set, ALLE_AFSNIT.length),
      ...kapRaekker,
      el("h3", {}, u("slutninger", opd.slutninger.size, alleSlut.length)),
      slutListe,
      el("h3", {}, u("praestationer", opd.praestationer.size, praest.length)),
      praestListe,
      el("p", { class: "doede" }, u("doede", opd.doede)),
      el("button", {
        class: "lille", type: "button",
        onclick: () => {
          if (!confirm(u("bekraeftNulstil"))) return;
          for (const k of ["afsnit", "slutninger", "ting", "praestationer"]) opd[k].clear();
          opd.doede = 0;
          gemOpd();
          dlg.close();
        },
      }, u("nulstil"))
    );
    dlg.addEventListener("close", () => dlg.remove());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    document.body.append(dlg);
    dlg.showModal();
  }

  // ---------- Hjælpere ----------
  const d6 = () => 1 + Math.floor(Math.random() * 6);

  function el(tag, attrs = {}, ...born) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v;
      else if (k === "onclick") e.addEventListener("click", v);
      else if (v === true) e.setAttribute(k, "");
      else if (v !== false && v != null) e.setAttribute(k, v);
    }
    for (const b of born) if (b != null) e.append(b);
    return e;
  }

  // Som append(), men springer null/undefined over (ellers skrives "null" på siden)
  function fyld(maal, ...dele) {
    maal.append(...dele.filter((d) => d != null));
  }

  function illustration(src, tekst) {
    if (!src) return null;
    const img = el("img", { src, alt: tekst || "", loading: "lazy" });
    img.addEventListener("error", () => fig.remove()); // manglende billede → bare ingen billede
    const fig = el("figure", { class: "illustration" }, img, tekst ? el("figcaption", {}, tekst) : null);
    return fig;
  }

  // Stemning: skifter baggrundens farve (skov, flod, tårn …). Se style.css.
  function saetStemning(navn) {
    document.body.dataset.stemning = navn || "";
  }

  // ---------- Lyd (laves med Web Audio – ingen lydfiler) ----------
  const Lyd = (() => {
    let ctx = null;
    let til = false;
    try { til = localStorage.getItem("eventyr-lyd") === "til"; } catch (e) { /* ignorer */ }

    function lydkort() {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    function stoej(varighed, frekvens, styrke = 0.3, filter = "bandpass") {
      const a = lydkort();
      const n = Math.floor(a.sampleRate * varighed);
      const buf = a.createBuffer(1, n, a.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
      const src = a.createBufferSource();
      src.buffer = buf;
      const f = a.createBiquadFilter();
      f.type = filter;
      f.frequency.value = frekvens;
      const g = a.createGain();
      g.gain.value = styrke;
      src.connect(f).connect(g).connect(a.destination);
      src.start();
    }
    function tone(frekvens, start, varighed, styrke = 0.12, type = "triangle") {
      const a = lydkort();
      const o = a.createOscillator();
      const g = a.createGain();
      const tt = a.currentTime + start;
      o.type = type;
      o.frequency.value = frekvens;
      g.gain.setValueAtTime(0, tt);
      g.gain.linearRampToValueAtTime(styrke, tt + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, tt + varighed);
      o.connect(g).connect(a.destination);
      o.start(tt);
      o.stop(tt + varighed + 0.05);
    }
    const lyde = {
      side: () => stoej(0.4, 1600, 0.15),
      terning: () => { for (let i = 0; i < 4; i++) setTimeout(() => stoej(0.05, 2800, 0.35, "highpass"), i * 70 + Math.random() * 30); },
      hug: () => { stoej(0.2, 700, 0.6); tone(180, 0, 0.15, 0.1, "sawtooth"); },
      au: () => { stoej(0.25, 300, 0.7, "lowpass"); tone(110, 0, 0.3, 0.15, "sine"); },
      held: () => [880, 1175, 1568].forEach((f, i) => tone(f, i * 0.07, 0.4, 0.07, "sine")),
      sejr: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.16, 0.7)),
      doed: () => [220, 196, 165, 110].forEach((f, i) => tone(f, i * 0.32, 0.9, 0.12, "sine")),
    };
    return {
      get til() { return til; },
      skift() {
        til = !til;
        try { localStorage.setItem("eventyr-lyd", til ? "til" : "fra"); } catch (e) { /* ignorer */ }
        if (til) lyde.side();
        return til;
      },
      spil(navn) {
        if (!til) return;
        try { lyde[navn]?.(); } catch (e) { /* lyd er ikke vigtig nok til at stoppe spillet */ }
      },
    };
  })();

  const lydknap = document.getElementById("lyd");
  const tegnLydknap = () => {
    lydknap.textContent = Lyd.til ? "🔊" : "🔇";
    lydknap.setAttribute("aria-label", Lyd.til ? u("lydFra") : u("lydTil"));
    lydknap.title = Lyd.til ? u("lydStatusTil") : u("lydStatusFra");
  };
  lydknap.addEventListener("click", () => { Lyd.skift(); tegnLydknap(); });

  // ---------- Sprogskift ----------
  const sprogknap = document.getElementById("sprog");
  function oversaetSide() {
    document.documentElement.lang = SPROG;
    document.title = t(STORY.titel);
    sprogknap.textContent = u("sprogknap");
    sprogknap.title = u("sprogTitel");
    for (const e of document.querySelectorAll("[data-ui]")) e.textContent = u(e.dataset.ui);
    for (const e of document.querySelectorAll("[data-stat]")) e.textContent = statNavn(e.dataset.stat);
    tegnLydknap();
  }
  sprogknap.addEventListener("click", () => {
    SPROG = SPROG === "da" ? "en" : "da";
    try { localStorage.setItem("eventyr-sprog", SPROG); } catch (e) { /* ignorer */ }
    oversaetSide();
    // Tegn den aktuelle side igen på det nye sprog – uden at effekterne gælder igen.
    //  Midt i en kamp venter vi, så kampen ikke starter forfra.
    const midtIKamp = bog.querySelector(".kamp .kampknapper");
    if (spiller && aktueltAfsnit != null && !ark.hidden) {
      if (!midtIKamp) gaaTil(aktueltAfsnit, { fraGem: true, vundet: kampVundet });
      opdaterArk();
    } else if (!bog.querySelector(".slutskilt")) {
      visStart();
    }
  });

  function afsnitTekst(tekst) {
    const div = el("div", { class: "tekst" });
    const stykker = Array.isArray(tekst) ? tekst : String(tekst).split(/\n\s*\n/);
    for (const s of stykker) div.append(el("p", {}, s.trim()));
    return div;
  }

  function nySide(klasse = "") {
    bog.replaceChildren();
    bog.className = "bog " + klasse;
    // genstart blad-animationen
    void bog.offsetWidth;
    bog.style.animation = "none";
    void bog.offsetWidth;
    bog.style.animation = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Startskærm og terningeslag ----------
  function slaaEvner() {
    const evne = d6() + 6;
    const udh = d6() + d6() + 12;
    const held = d6() + 6;
    const karisma = d6() + 6;
    return {
      evne, udholdenhed: udh, held, karisma, guld: STORY.startGuld ?? 5,
      max: { evne, udholdenhed: udh, held, karisma },
      inventar: [...(STORY.startInventar || [])],
      foelge: [],
      minder: [],
    };
  }

  function visStart() {
    ark.hidden = true;
    nySide();
    let slag = slaaEvner();

    const vaerdier = el("div", { class: "slag" });
    const tegnSlag = () => {
      vaerdier.replaceChildren(
        ...[[statNavn("evne"), slag.evne], [statNavn("udholdenhed"), slag.udholdenhed], [statNavn("held"), slag.held], [statNavn("karisma"), slag.karisma]]
          .map(([navn, v]) => el("div", {}, el("span", { class: "vaerdi" }, String(v)), el("span", { class: "navn" }, navn)))
      );
    };
    tegnSlag();

    const gemt = hentGemt();
    const fortsaet = gemt
      ? el("div", { class: "gemt" },
          el("p", {}, u("gemt", gemt.afsnit, gemt.spiller.udholdenhed)),
          el("button", {
            class: "stor", type: "button",
            onclick: () => {
              spiller = gemt.spiller;
              ark.hidden = false;
              saetStemning(gemt.stemning);
              gaaTil(gemt.afsnit, { fraGem: true, vundet: !!gemt.kampVundet });
            },
          }, u("fortsaetEventyr"))
        )
      : null;

    saetStemning(STORY.forsidestemning || "");
    fyld(bog,
      el("h1", {}, t(STORY.titel)),
      el("p", { class: "undertitel" }, t(STORY.undertitel) || ""),
      el("p", { class: "opd-link" },
        el("button", { class: "lille", type: "button", onclick: visOpdagelser },
          u("opdKnap", opd.praestationer.size, (STORY.praestationer || []).length)),
        el("button", { class: "lille", type: "button", onclick: visKort }, u("kort"))),
      illustration(STORY.forsidebillede),
      fortsaet,
      afsnitTekst(t(STORY.intro)),
      el("h2", {}, u("dineEvner")),
      el("p", { class: "regel" }, u("evneRegel")),
      vaerdier,
      el("div", { class: "knapper" },
        el("button", { class: "stor sekundaer", type: "button", onclick: () => { slag = slaaEvner(); tegnSlag(); } }, u("slaaIgen")),
        el("button", {
          class: gemt ? "stor sekundaer" : "stor", type: "button",
          onclick: () => begynd(slag, STORY.start, null, gemt),
        }, gemt ? u("begyndNyt") : u("begynd"))
      ),
      kapitelvalg(() => slag, gemt)
    );
  }

  // Start et nyt eventyr – evt. i et senere kapitel med standard-udstyr
  function begynd(slag, start, udstyr, gemt) {
    if (gemt && !confirm(u("bekraeftNyt"))) return;
    const s = JSON.parse(JSON.stringify(slag));
    if (udstyr) {
      if (udstyr.inventar) s.inventar = [...udstyr.inventar];
      if (typeof udstyr.guld === "number") s.guld = udstyr.guld;
      for (const [stat, n] of Object.entries(udstyr.loeft || {})) {
        s.max[stat] += n;
        s[stat] += n;
      }
    }
    spiller = s;
    ark.hidden = false;
    gaaTil(start);
  }

  function kapitelvalg(hentSlag, gemt) {
    const senere = (STORY.kapitler || []).filter((k) => k.start !== STORY.start);
    if (!senere.length) return null;
    return el("details", { class: "kapitelvalg" },
      el("summary", {}, u("senereKapitel")),
      el("p", { class: "regel" }, u("kapitelRegel")),
      el("div", { class: "knapper" },
        ...senere.map((k) => el("button", {
          class: "stor sekundaer", type: "button",
          onclick: () => begynd(hentSlag(), k.start, k.udstyr, gemt),
        }, t(k.titel)))
      )
    );
  }

  // ---------- Effekter ----------
  function anvendEffekter(eff) {
    const log = [];
    if (!eff) return log;

    for (const stat of ["evne", "udholdenhed", "held", "karisma", "guld"]) {
      if (typeof eff[stat] !== "number" || eff[stat] === 0) continue;
      const foer = spiller[stat];
      let efter = foer + eff[stat];
      if (stat !== "guld" && spiller.max[stat] != null) efter = Math.min(efter, spiller.max[stat]);
      efter = Math.max(0, efter);
      spiller[stat] = efter;
      const diff = efter - foer;
      if (diff !== 0) {
        log.push({ klasse: diff < 0 ? "minus" : "plus", tekst: `${diff > 0 ? "+" : "−"}${Math.abs(diff)} ${statNavn(stat)}` });
        blink(stat);
      }
    }
    // "loeft" hæver både startværdien og den nuværende værdi (fx et magisk sværd)
    for (const [stat, n] of Object.entries(eff.loeft || {})) {
      if (spiller.max[stat] == null || !n) continue;
      spiller.max[stat] += n;
      spiller[stat] += n;
      log.push({ klasse: "plus", tekst: `+${n} ${statNavn(stat)} ${u("permanent")}` });
      blink(stat);
    }
    for (const ting of [].concat(eff.giv || [])) {
      if (!spiller.inventar.includes(ting)) {
        spiller.inventar.push(ting);
        log.push({ klasse: "ting", tekst: `+ ${tingNavn(ting)}` });
        opd.ting.add(ting);
      }
    }
    for (const ting of [].concat(eff.tag || [])) {
      const i = spiller.inventar.indexOf(ting);
      if (i >= 0) {
        spiller.inventar.splice(i, 1);
        log.push({ klasse: "minus", tekst: `− ${tingNavn(ting)}` });
      }
    }
    // Minder: vigtige valg, som historien husker på tværs af kapitler
    spiller.minder = spiller.minder || [];
    for (const m of [].concat(eff.husk || [])) {
      if (!spiller.minder.includes(m)) spiller.minder.push(m);
    }
    // Følgesvende kommer og går
    spiller.foelge = spiller.foelge || [];
    if (eff.forladAlle && spiller.foelge.length) {
      for (const navn of spiller.foelge) log.push({ klasse: "minus", tekst: u("gaarSinVej", foelgeNavn(navn)) });
      spiller.foelge = [];
    }
    for (const navn of [].concat(eff.forlad || [])) {
      const i = spiller.foelge.indexOf(navn);
      if (i >= 0) {
        spiller.foelge.splice(i, 1);
        log.push({ klasse: "minus", tekst: u("gaarSinVej", foelgeNavn(navn)) });
      }
    }
    for (const navn of [].concat(eff.foelge || [])) {
      if (!spiller.foelge.includes(navn)) {
        spiller.foelge.push(navn);
        log.push({ klasse: "plus", tekst: u("foelgerMed", foelgeNavn(navn)) });
      }
    }
    return log;
  }

  // ---------- Brug af ting ----------
  function brugTing(navn) {
    const def = (STORY.genstande || {})[navn];
    const i = spiller.inventar.indexOf(navn);
    if (!def || !def.brug || i < 0 || spiller.udholdenhed <= 0) return;
    spiller.inventar.splice(i, 1);
    const log = anvendEffekter(def.brug);
    Lyd.spil("held");
    toast(u("duBruger", def.ikon || "🎒", tingNavn(navn)), log.map((l) => l.tekst).join(" · ") || u("intetSker"));
    opdaterArk();
    gem();
  }

  function visTing(navn) {
    const def = (STORY.genstande || {})[navn] || {};
    const kanBruges = !!def.brug && spiller.inventar.includes(navn) && spiller.udholdenhed > 0;
    const dlg = el("dialog", { class: "ting-dialog" },
      el("button", { class: "luk", type: "button", "aria-label": u("luk"), onclick: () => dlg.close() }, "✕"),
      el("div", { class: "ting-ikon" }, def.ikon || "🎒"),
      el("h2", {}, tingNavn(navn)),
      el("p", {}, t(def.tekst) || u("enTing")),
      kanBruges
        ? el("button", { class: "stor", type: "button", onclick: () => { dlg.close(); brugTing(navn); } }, u("brug", tingNavn(navn)))
        : null
    );
    dlg.addEventListener("close", () => dlg.remove());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    document.body.append(dlg);
    dlg.showModal();
  }

  function visFoelgesvend(navn) {
    const def = (STORY.foelgesvende || {})[navn] || {};
    const evne = def.heling ? u("heler", def.heling) : u("skade", def.skade || 1);
    const dlg = el("dialog", { class: "ting-dialog" },
      el("button", { class: "luk", type: "button", "aria-label": u("luk"), onclick: () => dlg.close() }, "✕"),
      el("div", { class: "ting-ikon" }, def.ikon || "🤝"),
      el("h2", {}, foelgeNavn(navn)),
      el("p", {}, t(def.tekst) || u("dinFoelgesvend")),
      el("p", { class: "regel" }, u("iKamp", evne.toLowerCase(), Math.round((def.chance || 0) * 100)))
    );
    dlg.addEventListener("close", () => dlg.remove());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    document.body.append(dlg);
    dlg.showModal();
  }

  function blink(stat) {
    const dd = document.getElementById("stat-" + stat);
    if (!dd) return;
    dd.classList.remove("blink");
    void dd.offsetWidth;
    dd.classList.add("blink");
  }

  // ---------- Valg ----------
  // Tekstvarianter: { kraever?: "ting" | ["ting", ...], mangler?: ..., tekst, billede?, billedtekst? }
  //  Den første variant, hvis betingelser passer med oppakningen, erstatter
  //  afsnittets tekst – fx når en fange allerede er sluppet fri. Varianten kan
  //  også skifte billedet ud (eller skjule det med billede: null).
  function harAlle(liste) {
    return [].concat(liste || []).every((t) => spiller.inventar.includes(t));
  }
  function harIngen(liste) {
    return [].concat(liste || []).every((t) => !spiller.inventar.includes(t));
  }
  // Betingelser på ting (kraever/mangler) og minder (husker/glemt)
  function opfylder(x) {
    const minder = spiller.minder || [];
    return harAlle(x.kraever) && harIngen(x.mangler)
      && [].concat(x.husker || []).every((m) => minder.includes(m))
      && [].concat(x.glemt || []).every((m) => !minder.includes(m));
  }
  function valgtVariant(a) {
    return (a.varianter || []).find(opfylder) || null;
  }
  // Ekstra tekst: afsnit, der føjes til, når betingelserne passer (fx et minde)
  function ekstraTekst(a) {
    return (a.ekstra || []).filter(opfylder).map((x) => x.tekst);
  }

  function kanVaelge(v) {
    if (v.kraever && !spiller.inventar.includes(v.kraever)) return { synlig: false };
    if (v.mangler && spiller.inventar.includes(v.mangler)) return { synlig: false };
    if (v.husker && !(spiller.minder || []).includes(v.husker)) return { synlig: false };
    if (v.glemt && (spiller.minder || []).includes(v.glemt)) return { synlig: false };
    if (v.kraeverGuld && spiller.guld < v.kraeverGuld) return { synlig: true, aktiv: false, grund: u("kraeverGuld", v.kraeverGuld) };
    // Karisma: nogle samtaler kræver, at folk kan lide dig – andre, at du er grov og ligefrem
    const kar = spiller.karisma ?? 9;
    if (v.kraeverKarisma && kar < v.kraeverKarisma) return { synlig: true, aktiv: false, grund: u("kraeverKarisma", v.kraeverKarisma) };
    if (v.hoejstKarisma && kar > v.hoejstKarisma) return { synlig: true, aktiv: false, grund: u("hoejstKarisma", v.hoejstKarisma) };
    return { synlig: true, aktiv: true };
  }

  // ---------- Vis et afsnit ----------
  function gaaTil(id, { fraGem = false, vundet = false, besked = null } = {}) {
    const a = STORY.afsnit[id];
    if (!a) {
      nySide();
      bog.append(el("h2", {}, u("fejlTitel")), el("p", {}, u("fejlTekst", id)));
      return;
    }

    // Effekter gælder kun, når man går ind i afsnittet – ikke når man henter et gemt spil
    const log = fraGem ? [] : anvendEffekter(a.effekter);
    if (besked) log.unshift(besked);
    aktueltAfsnit = id;
    kampVundet = vundet;
    gem();
    opdaterArk();
    if (!fraGem) noter({ afsnit: id });

    const doed = spiller.udholdenhed <= 0 || a.slut === "død";
    nySide(a.slut === "sejr" ? "slut-sejr" : doed ? "slut-dod" : "");
    if (a.stemning !== undefined) saetStemning(a.stemning);
    if (!fraGem) Lyd.spil("side");

    fyld(bog, a.kapitel ? el("h2", { class: "kapitel" }, t(a.kapitel)) : null, el("span", { class: "nummer" }, String(id)), ...(() => {
      const v = valgtVariant(a);
      const billede = v && "billede" in v ? v.billede : a.billede;
      const billedtekst = v && "billedtekst" in v ? v.billedtekst : a.billedtekst;
      const ekstra = ekstraTekst(a);
      const tekst = [t(v ? v.tekst : a.tekst), ...ekstra.map(t)].join("\n\n");
      return [illustration(billede, t(billedtekst)), afsnitTekst(tekst)];
    })());

    if (log.length) {
      bog.append(el("ul", { class: "effekter" }, ...log.map((l) => el("li", { class: l.klasse }, l.tekst))));
    }

    if (doed || a.slut) {
      const sejr = a.slut === "sejr" && !doed;
      const udmattet = doed && a.slut !== "død";
      if (!fraGem) noter({ slut: udmattet ? "udmattet" : id, doed: !sejr });
      visSlut(sejr, udmattet, doed ? null : a.fortsaet);
      return;
    }

    if (a.kamp && !kampVundet) {
      visKamp(a, () => { kampVundet = true; gem(); visValg(a); });
    } else {
      visValg(a);
    }
  }

  // fortsaet: { til, tekst } – en sejr, der fører videre til næste kapitel.
  //  Så beholdes det gemte spil, og spilleren kan fortsætte med samme helt.
  function visSlut(sejr, udmattet, fortsaet = null) {
    if (sejr && fortsaet) {
      saetStemning("sejr");
      Lyd.spil("sejr");
      bog.classList.add("slut-sejr");
      bog.append(
        el("h2", { class: "slutskilt" }, u("kapitelSlut")),
        el("div", { class: "knapper" },
          el("button", { class: "stor", type: "button", onclick: () => gaaTil(fortsaet.til) }, t(fortsaet.tekst) || u("naesteKapitel")),
          el("button", { class: "stor sekundaer", type: "button", onclick: () => { sletGemt(); aktueltAfsnit = null; visStart(); } }, u("forfra"))
        )
      );
      return;
    }
    sletGemt();
    aktueltAfsnit = null;
    saetStemning(sejr ? "sejr" : "død");
    Lyd.spil(sejr ? "sejr" : "doed");
    bog.classList.toggle("slut-dod", !sejr);
    bog.classList.toggle("slut-sejr", sejr);
    if (udmattet) {
      bog.append(el("p", {}, u("udmattet")));
    }
    bog.append(
      el("h2", { class: "slutskilt" }, sejr ? u("sejrSkilt") : u("doedSkilt")),
      el("div", { class: "knapper" }, el("button", { class: "stor", type: "button", onclick: visStart }, u("spilIgen")))
    );
  }

  // Ændr en stat (holder sig inden for 0 og startværdien) og opdatér arket
  function aendre(stat, n) {
    let v = spiller[stat] + n;
    if (stat !== "guld" && spiller.max[stat] != null) v = Math.min(v, spiller.max[stat]);
    spiller[stat] = Math.max(0, v);
    blink(stat);
    opdaterArk();
    if (spiller.udholdenhed > 0) gem();
  }

  // ---------- Kamp ----------
  //  Hver runde: begge slår 2 terninger + Evne. Den laveste mister 2 Udholdenhed.
  //  Uafgjort: ingen skade. Efter et træf kan man "prøve lykken":
  //  slå 2 terninger ≤ Held = heldig. Held falder med 1 hver gang.
  //    Du ramte:  heldig → +2 ekstra skade, uheldig → 1 skade mindre
  //    Du blev ramt: heldig → 1 skade mindre, uheldig → 1 skade ekstra
  const vis = (ds) => `🎲${ds.join("+")}`;

  function visKamp(a, naarVundet) {
    const fjender = [].concat(a.kamp).map((f) => ({ ...f, liv: f.udholdenhed }));
    let nr = 0;          // hvilken fjende vi kæmper mod
    let runde = 0;
    let sidste = null;   // "ramte" | "ramt" | null – åbner for "Prøv lykken"
    let animation = null; // samme værdier – hvilken rystelse der skal vises ved næste tegning
    let truffet = -1;     // hvilken fjende der lige er blevet ramt
    const log = [];
    const boks = el("section", { class: "kamp", "aria-live": "polite" });
    bog.append(boks);

    function tjekSlut() {
      if (spiller.udholdenhed <= 0) {
        tegn(false);
        noter({ slut: "udmattet", doed: true });
        visSlut(false, true);
        return true;
      }
      const f = fjender[nr];
      if (f.liv <= 0) {
        log.unshift({ k: "vandt", t: u("falder", t(f.navn)) });
        nr++;
        sidste = null;
        if (nr >= fjender.length) {
          tegn(false);
          boks.append(el("p", { class: "sejrtekst" }, fjender.length > 1 ? u("alleBesejret") : u("besejret", t(f.navn))));
          naarVundet();
          return true;
        }
      }
      return false;
    }

    function angrib() {
      const f = fjender[nr];
      runde++;
      const mine = [d6(), d6()], dens = [d6(), d6()];
      const dinStyrke = mine[0] + mine[1] + spiller.evne;
      const densStyrke = dens[0] + dens[1] + f.evne;
      const tal = `${u("du")} ${vis(mine)} + ${spiller.evne} = ${dinStyrke} · ${t(f.navn)} ${vis(dens)} + ${f.evne} = ${densStyrke}`;
      Lyd.spil("terning");
      if (dinStyrke > densStyrke) {
        f.liv -= 2; sidste = "ramte";
        log.unshift({ k: "ramte", t: u("runde", runde, tal) + " " + u("duRammer") });
        setTimeout(() => Lyd.spil("hug"), 300);
      } else if (densStyrke > dinStyrke) {
        aendre("udholdenhed", -2); sidste = "ramt";
        log.unshift({ k: "ramt", t: u("runde", runde, tal) + " " + u("duRamt") });
        setTimeout(() => Lyd.spil("au"), 300);
      } else {
        sidste = null;
        log.unshift({ k: "lige", t: u("runde", runde, tal) + " " + u("parerer") });
      }
      animation = sidste;
      truffet = nr;
      foelgesvendeHandler(f);
      if (!tjekSlut()) tegn(true);
    }

    // Hver runde kan dine følgesvende hjælpe til
    function foelgesvendeHandler(f) {
      for (const navn of spiller.foelge || []) {
        const def = (STORY.foelgesvende || {})[navn];
        if (!def || f.liv <= 0 || spiller.udholdenhed <= 0 || Math.random() >= (def.chance || 0)) continue;
        if (def.skade) {
          f.liv -= def.skade;
          if (animation !== "ramt") { animation = "ramte"; truffet = nr; }
          log.unshift({ k: "ramte", t: `${def.ikon || "🤝"} ${t(def.handling) || u("hjaelper", foelgeNavn(navn))}: ${u("mister", t(f.navn), def.skade)}` });
        }
        if (def.heling) {
          aendre("udholdenhed", def.heling);
          log.unshift({ k: "ramte", t: `${def.ikon || "🤝"} ${t(def.handling) || u("hjaelper", foelgeNavn(navn))} (+${def.heling} ${statNavn("udholdenhed")}).` });
        }
      }
    }

    function proevLykken() {
      const f = fjender[nr];
      const ds = [d6(), d6()];
      const heldig = ds[0] + ds[1] <= spiller.held;
      aendre("held", -1);
      Lyd.spil("terning");
      if (heldig) setTimeout(() => Lyd.spil("held"), 300);
      animation = sidste === "ramte" ? (heldig ? "ramte" : null) : (heldig ? null : "ramt");
      truffet = nr;
      const intro = u("lykkeIntro", vis(ds), ds[0] + ds[1], spiller.held + 1);
      if (sidste === "ramte") {
        if (heldig) { f.liv -= 2; log.unshift({ k: "ramte", t: intro + u("lykkeRamte") }); }
        else { f.liv += 1; log.unshift({ k: "ramt", t: intro + u("uheldRamte") }); }
      } else {
        if (heldig) { aendre("udholdenhed", 1); log.unshift({ k: "ramte", t: intro + u("lykkeRamt") }); }
        else { aendre("udholdenhed", -1); log.unshift({ k: "ramt", t: intro + u("uheldRamt") }); }
      }
      sidste = null;
      if (!tjekSlut()) tegn(true);
    }

    function flygt() {
      aendre("udholdenhed", -2);
      if (spiller.udholdenhed <= 0) {
        log.unshift({ k: "ramt", t: u("flygtRamt") });
        tegn(false);
        noter({ slut: "udmattet", doed: true });
        visSlut(false, true);
        return;
      }
      gaaTil(a.flygt.til);
    }

    function tegn(aktiv) {
      const kort = fjender.map((x, j) =>
        el("div", { class: "fjende" + (aktiv && j === nr ? " aktiv" : "") + (x.liv <= 0 ? " faldet" : "") + (animation === "ramte" && j === truffet ? " truffet" : "") },
          el("span", { class: "fnavn" }, t(x.navn)),
          el("span", {}, u("fEvne", x.evne)),
          el("span", {}, u("fUdh", Math.max(0, x.liv), x.udholdenhed))
        )
      );
      const knapper = aktiv
        ? el("div", { class: "kampknapper" },
            el("button", { class: "stor", type: "button", onclick: angrib }, u("angrib", t(fjender[nr].navn))),
            el("button", {
              class: "stor sekundaer", type: "button", onclick: proevLykken,
              disabled: !sidste || spiller.held <= 0,
              title: u("lykkeTitel"),
            }, u("proevLykken")),
            a.flygt ? el("button", { class: "stor sekundaer", type: "button", onclick: flygt }, `🏃 ${t(a.flygt.tekst) || u("flygt")} ${u("flygtPris")}`) : null
          )
        : null;
      boks.replaceChildren();
      fyld(boks,
        el("h2", {}, u("kampTitel")),
        el("div", { class: "fjender" }, ...kort),
        knapper,
        log.length ? el("ol", { class: "kamplog" }, ...log.map((l) => el("li", { class: l.k }, l.t))) : null
      );
      // Ryst skærmen når spilleren bliver ramt
      bog.classList.remove("ryst");
      if (animation === "ramt") { void bog.offsetWidth; bog.classList.add("ryst"); }
      animation = null;
    }

    tegn(true);
  }

  // Et valg kan være en lykketest: { test: "held", til: <heldig>, ellers: <uheldig> }
  //  Slå 2 terninger – højst din Held = heldig. Held falder altid med 1.
  function vaelg(v) {
    if (v.test === "karisma") return karismaproeve(v);
    if (v.test !== "held") return gaaTil(v.til);
    const ds = [d6(), d6()];
    const sum = ds[0] + ds[1];
    const heldig = sum <= spiller.held;
    const foer = spiller.held;
    spiller.held = Math.max(0, spiller.held - 1);
    Lyd.spil("terning");
    if (heldig) setTimeout(() => Lyd.spil("held"), 300);
    gaaTil(heldig ? v.til : v.ellers, {
      besked: {
        klasse: heldig ? "plus" : "minus",
        tekst: u("heldBesked", ds[0], ds[1], sum, foer, heldig),
      },
    });
  }

  // Karismaprøve: slå 2 terninger – højst din Karisma = det lykkes.
  //  I modsætning til Held bliver Karisma ikke brugt op af at prøve.
  function karismaproeve(v) {
    const ds = [d6(), d6()];
    const sum = ds[0] + ds[1];
    const kar = spiller.karisma ?? 9;
    const lykkes = sum <= kar;
    Lyd.spil("terning");
    if (lykkes) setTimeout(() => Lyd.spil("held"), 300);
    gaaTil(lykkes ? v.til : v.ellers, {
      besked: {
        klasse: lykkes ? "plus" : "minus",
        tekst: u("karismaBesked", ds[0], ds[1], sum, kar, lykkes),
      },
    });
  }

  function visValg(a) {
    const liste = el("ul", { class: "valg" });
    for (const v of a.valg || []) {
      const status = kanVaelge(v);
      if (!status.synlig) continue;
      const knap = el("button", { type: "button", disabled: !status.aktiv, onclick: () => vaelg(v) },
        el("span", {}, t(v.tekst) + (status.grund ? ` (${status.grund})` : "")),
        el("span", { class: "til" }, v.test === "held" ? u("proevLykken") : v.test === "karisma" ? u("karismaproeve") : u("gaaTil", v.til))
      );
      liste.append(el("li", {}, knap));
    }
    bog.append(liste);
    liste.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
  }

  // ---------- Eventyrark ----------
  function opdaterArk() {
    document.getElementById("stat-evne").textContent = `${spiller.evne} / ${spiller.max.evne}`;
    document.getElementById("stat-udholdenhed").textContent = `${spiller.udholdenhed} / ${spiller.max.udholdenhed}`;
    document.getElementById("stat-held").textContent = `${spiller.held} / ${spiller.max.held}`;
    document.getElementById("stat-karisma").textContent = `${spiller.karisma ?? 9} / ${spiller.max.karisma ?? 9}`;
    document.getElementById("stat-guld").textContent = spiller.guld;
    const ul = document.getElementById("inventar");
    const genstande = STORY.genstande || {};
    ul.replaceChildren(
      ...(spiller.inventar.length
        ? spiller.inventar.map((id) => {
            const def = genstande[id] || {};
            return el("li", { class: def.brug ? "kan-bruges" : "" },
              el("button", { type: "button", class: "ting-knap", title: def.brug ? u("tingTitelBrug") : u("tingTitel"), onclick: () => visTing(id) },
                def.ikon ? el("span", { class: "ikon" }, def.ikon) : null, tingNavn(id), def.brug ? el("span", { class: "brug-maerke" }, u("brugMaerke")) : null));
          })
        : [el("li", { class: "tom" }, u("tom"))])
    );
    const fl = document.getElementById("foelge");
    const foelge = spiller.foelge || [];
    document.getElementById("foelge-titel").hidden = !foelge.length;
    fl.hidden = !foelge.length;
    fl.replaceChildren(...foelge.map((n) => {
      const def = (STORY.foelgesvende || {})[n] || {};
      return el("li", {}, el("button", { type: "button", class: "ting-knap", onclick: () => visFoelgesvend(n) },
        el("span", { class: "ikon" }, def.ikon || "🤝"), foelgeNavn(n)));
    }));
  }

  document.getElementById("opdagelser").addEventListener("click", visOpdagelser);
  document.getElementById("kort").addEventListener("click", visKort);

  document.getElementById("forfra").addEventListener("click", () => {
    if (confirm(u("bekraeftForfra"))) {
      sletGemt();
      aktueltAfsnit = null;
      visStart();
    }
  });

  // ---------- Kom i gang ----------
  oversaetSide();
  visStart();

  // Til fejlsøgning i konsollen: tjekHistorie()
  window.tjekHistorie = function () {
    const ids = new Set(Object.keys(STORY.afsnit).map(Number));
    const naaet = new Set();
    const fejl = [];
    const koe = [STORY.start];
    while (koe.length) {
      const id = koe.pop();
      if (naaet.has(id)) continue;
      naaet.add(id);
      const a = STORY.afsnit[id];
      if (!a) { fejl.push(`Afsnit ${id} mangler`); continue; }
      if (!a.slut && !(a.valg || []).length) fejl.push(`Afsnit ${id} har ingen valg og er ikke en slutning`);
      for (const v of a.valg || []) {
        koe.push(v.til);
        if (v.test) {
          if (v.ellers == null) fejl.push(`Afsnit ${id}: lykke-valget "${v.tekst}" mangler "ellers"`);
          else koe.push(v.ellers);
        }
      }
      if (a.flygt) koe.push(a.flygt.til);
      if (a.fortsaet) koe.push(a.fortsaet.til);
    }
    for (const id of ids) if (!naaet.has(id)) fejl.push(`Afsnit ${id} kan ikke nås`);
    for (const p of STORY.praestationer || []) {
      for (const n of [].concat(p.afsnit ?? [], p.nogenAfsnit ?? [])) {
        if (!ids.has(n)) fejl.push(`Præstationen "${t(p.titel)}" peger på afsnit ${n}, som ikke findes`);
      }
    }
    // Alle tekster skal findes på både dansk og engelsk
    const sprog = (x, hvor) => {
      if (x == null) return;
      if (!erTekst(x) || !x.da || !x.en) fejl.push(`${hvor}: mangler ${erTekst(x) && x.da ? "engelsk" : "dansk/engelsk"} tekst`);
    };
    for (const [id, a] of Object.entries(STORY.afsnit)) {
      const h = `Afsnit ${id}`;
      for (const k of ["tekst", "kapitel", "billedtekst", "slutnavn"]) sprog(a[k], `${h} ${k}`);
      for (const v of a.valg || []) sprog(v.tekst, `${h} valg`);
      for (const f of [].concat(a.kamp || [])) sprog(f.navn, `${h} kamp`);
      for (const v of a.varianter || []) { sprog(v.tekst, `${h} variant`); sprog(v.billedtekst, `${h} variant-billedtekst`); }
      for (const x of a.ekstra || []) sprog(x.tekst, `${h} ekstra`);
      if (a.flygt) sprog(a.flygt.tekst, `${h} flygt`);
      if (a.fortsaet) sprog(a.fortsaet.tekst, `${h} fortsaet`);
      for (const tg of [].concat(a.effekter?.giv || [])) if (!STORY.genstande[tg]) fejl.push(`${h}: tingen "${tg}" har intet navn i genstande`);
    }
    for (const [id, g] of Object.entries(STORY.genstande || {})) { sprog(g.navn, `Ting ${id}`); sprog(g.tekst, `Ting ${id} tekst`); }
    for (const [id, f] of Object.entries(STORY.foelgesvende || {})) { sprog(f.navn, `Følge ${id}`); sprog(f.tekst, `Følge ${id} tekst`); sprog(f.handling, `Følge ${id} handling`); }
    for (const k of STORY.kapitler || []) sprog(k.titel, "Kapiteltitel");
    for (const p of STORY.praestationer || []) { sprog(p.titel, `Præstation ${p.id}`); sprog(p.tekst, `Præstation ${p.id} tekst`); }
    for (const st of STORY.kort?.steder || []) sprog(st.navn, `Kortsted ${st.id}`);
    for (const k of ["titel", "undertitel", "intro"]) sprog(STORY[k], k);
    return fejl.length ? fejl : "Alt ser fint ud ✔";
  };
})();
