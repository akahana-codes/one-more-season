(function () {
  const S = STORY, E = Engine;
  const $ = (id) => document.getElementById(id);
  const main = $("main");
  let state = null;
  let shown = {};   // last bar widths on screen, so bars glide from old to new
  let settings = { size: "normal", motion: "auto", theme: "auto", tutorialSeen: false };

  /* ---------- settings (localStorage is optional) ---------- */
  function loadSettings() { try { const v = JSON.parse(localStorage.getItem("hra-settings")); if (v) settings = Object.assign(settings, v); } catch (e) {} applySettings(); }
  function saveSettings() { try { localStorage.setItem("hra-settings", JSON.stringify(settings)); } catch (e) {} applySettings(); }
  function applySettings() {
    document.documentElement.dataset.size = settings.size;
    document.documentElement.dataset.motion = settings.motion === "reduce" ? "reduce" : "";
    if (settings.theme === "light" || settings.theme === "dark") document.documentElement.dataset.theme = settings.theme; else delete document.documentElement.dataset.theme;
  }

  function answersAvailable() {
    if (typeof ANSWERS === "undefined" || !ANSWERS.items || !ANSWERS.items.length) return false;
    return ANSWERS.approved || /^(localhost|127\.|10\.|192\.168\.)/.test(location.hostname);
  }

  /* ---------- small inline icons (decorative, aria-hidden) ---------- */
  const ICON = {
    trust: '<path d="M4 12l5 5L20 6" />',
    community: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 20c0-2.5 1.6-4.4 4-4.8"/>',
    capacity: '<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3"/><path d="M6 11v3M9 11v3"/>',
    driven: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    encouraged: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
    overthinker: '<path d="M5 5h14v10H9l-4 4z"/><path d="M9 9h6M9 12h4"/>',
    nightowl: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
    default: '<circle cx="12" cy="12" r="8"/>'
  };
  function icon(name) { return `<svg class="ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON[name] || ICON.default}</svg>`; }
  const lvl = (v) => (v <= 35 ? "low" : v <= 50 ? "mid" : "ok");   // stat health for color and the Low tag
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function show(html, cls) {
    main.className = cls || "";
    main.innerHTML = html;
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    const bars = main.querySelectorAll(".bar>i[data-to]");
    if (bars.length) requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach((el) => { const from = parseFloat(el.style.width) || 0, to = +el.dataset.to, d = Math.round(to - from); el.style.width = to + "%"; shown[el.dataset.k] = to; const row = el.parentElement.previousElementSibling; if (d && row && row.classList.contains("row") && !row.querySelector(".delta")) { const s = document.createElement("span"); s.className = "delta " + (d > 0 ? "up" : "down"); s.textContent = (d > 0 ? "+" : "") + d; s.setAttribute("aria-hidden", "true"); row.firstElementChild.appendChild(s); } })));
    const sr = $("sr"), hd = main.querySelector("h1, h2");
    if (sr && hd) { sr.textContent = ""; setTimeout(() => { sr.textContent = hd.textContent; }, 50); }  // announce the new screen by its heading only
  }
  function bind(id, fn) { const el = $(id); if (el) el.addEventListener("click", fn); }

  /* ---------- screens ---------- */
  function title() {
    state = null; shown = {}; $("topbar").hidden = true; closeDrawer();
    show(`<section class="title-screen">
      <p class="tagline">Fall 2026 &middot; Residence Life</p>
      <h1>${esc(S.title)}</h1>
      <p class="muted">${esc(S.subtitle)}</p>
      <p class="muted small">Three parts, about 15 short scenes. It takes 5 to 10 minutes. There is no score and no login.</p>
      <div class="menu stack">
        <button class="primary" id="begin">Begin</button>
        <button id="linear">Read it straight</button>
        ${answersAvailable() ? '<button id="answers">The five answers</button>' : ""}
        <button id="howto">How this works</button>
        <button id="settings">Settings</button>
        <button id="credits">Credits</button>
      </div></section>`);
    bind("begin", loading); bind("linear", () => linear()); bind("answers", answersScreen); bind("howto", () => tutorial(true)); bind("settings", () => settingsScreen(title)); bind("credits", credits);
  }

  function loading() {   // no fake progress screen: first visit gets the short tutorial, later visits go straight in
    if (settings.tutorialSeen) intro(); else tutorial();
  }

  function statBars(st) {
    return Object.keys(S.statNames).map((k) => `<div class="stat" data-level="${lvl(st[k])}"><div class="row"><span>${icon(k)} ${S.statNames[k]}${lvl(st[k]) === "low" ? ' <b class="lowtag">Low</b>' : ""}</span><span>${st[k]}</span></div>
      <div class="bar" role="meter" aria-label="${S.statNames[k]}" aria-valuenow="${st[k]}" aria-valuemin="0" aria-valuemax="100"><i data-k="${k}" data-to="${st[k]}" style="width:${shown[k] != null ? shown[k] : st[k]}%"></i></div></div>`).join("");
  }

  function tutorial(fromTitle) {
    show(`<section><h2>How this works</h2>
      ${S.tutorial.map((c) => `<div class="card"><h3>${esc(c.h)}</h3><p>${esc(c.t)}</p></div>`).join("")}
      ${fromTitle ? '<div class="stack"><button class="primary" id="tback">Back to the title</button></div>' : '<div class="stack"><button class="primary" id="tgo">Got it</button><button class="ghost" id="tskip">Skip</button></div>'}</section>`);
    bind("tback", title);
    bind("tgo", () => { settings.tutorialSeen = true; saveSettings(); intro(); }); bind("tskip", () => { settings.tutorialSeen = true; saveSettings(); intro(); });
  }

  function intro() {
    state = E.newState(S); shown = {};
    $("topbar").hidden = false; updateReceiptCount();
    show(`<section><h2>August stat line</h2>
      <div class="card prose">${S.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <div class="card">${statBars(state.stats)}<p class="hours">Hours this phase: ${state.hours}</p>
        <p class="muted">Capacity is your energy. It also sets how many Hours you get next phase.</p></div>
      <div class="card"><h3>Traits</h3><p class="muted">Each one nudges a stat when it fits the moment.</p>
        <ul>${S.traits.map((t) => `<li>${icon(t.id)} <b>${esc(t.label)}</b>: ${esc(t.blurb)}</li>`).join("")}</ul></div>
      <button class="primary" id="start">Start the season</button></section>`);
    bind("start", () => phaseBanner());
  }

  function phaseBanner() {
    const sc = E.currentScene(state, S), ph = S.phases[sc.phase];
    show(`<section class="phase-banner"><p class="muted">Phase ${sc.phase + 1} of ${S.phases.length}</p><h2>${esc(ph.name)}</h2><p>${esc(ph.sub)}</p><p class="hours">Hours: ${state.hours}</p>${state.budgetNote ? `<p class="muted">${esc(state.budgetNote)}</p>` : ""}
      <button class="primary" id="go">Go</button></section>`);
    bind("go", scene);
  }

  function hud() {
    const eff = E.statusEffects(state);
    return `<div class="hud"><div class="hud-grid">${Object.keys(S.statNames).map((k) => `<div class="stat" data-level="${lvl(state.stats[k])}"><div class="row"><span>${icon(k)} ${S.statNames[k]}${lvl(state.stats[k]) === "low" ? ' <b class="lowtag">Low</b>' : ""}</span><span>${state.stats[k]}</span></div>
      <div class="bar" role="meter" aria-label="${S.statNames[k]}" aria-valuenow="${state.stats[k]}" aria-valuemin="0" aria-valuemax="100"><i data-k="${k}" data-to="${state.stats[k]}" style="width:${shown[k] != null ? shown[k] : state.stats[k]}%"></i></div></div>`).join("")}
      <div class="hours" aria-label="Hours left">Hours ${state.hours}</div></div>
      <div class="chips">${eff.map((e) => `<span class="chip ${e.kind}" title="${esc(e.text)}">${esc(e.name)}</span>`).join("")}</div></div>${eff.length ? `<p class="status-line">${eff.map((e) => `<b>${esc(e.name)}:</b> ${esc(e.text)}`).join(" ")}</p>` : ""}</div>`;
  }

  function promptChips(sc) { return `<div class="chips">${(sc.answers || []).map((n) => `<span class="chip prompt">Answers: ${esc(S.promptNames[n])}</span>`).join("")}</div>`; }
  function photoHtml(p) { return p && p.src ? `<figure><img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>` : ""; }
  function clipHtml(c) { return c && c.url ? `<p class="clipbtn"><a href="${esc(c.url)}" target="_blank" rel="noopener"><button type="button">Watch: ${esc(c.label)}</button></a></p>` : ""; }

  function scene() {
    const sc = E.currentScene(state, S);
    if (!sc) return review();
    const phaseScenes = S.scenes.filter((x) => x.phase === sc.phase);
    const pos = phaseScenes.indexOf(sc) + 1;
    show(`${hud()}
      <section class="card"><div class="scene-head"><h2>${esc(sc.title)}</h2><span class="date">${esc(sc.date)} &middot; ${pos}/${phaseScenes.length}</span></div>
        ${S.promptTagsOff ? "" : promptChips(sc)}
        <div class="prose">${sc.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
        ${photoHtml(sc.photo)}${clipHtml(sc.clip)}
        <div class="options">${sc.options.map((o, i) => { const inf = E.optionInfo(state, sc, o); const meta = inf.locked ? inf.reason : (inf.hours ? `Costs ${inf.hours} Hour${inf.hours > 1 ? "s" : ""}${inf.hours !== (o.hours || 0) ? ` (usually ${o.hours})` : ""}` : ""); return `<button data-i="${i}"${inf.locked ? ' disabled aria-disabled="true"' : ""}>${esc(o.label)}${meta ? `<span class="opt-meta">${esc(meta)}</span>` : ""}</button>`; }).join("")}</div></section>
      ${sc.kind === "choice" ? `<div class="skipbar"><button class="ghost" id="skip">What did Matt do? (skip to next phase)</button></div>` : ""}`, sc.quiet ? "quiet-scene" : "");
    main.querySelectorAll(".options button").forEach((b) => b.addEventListener("click", () => choose(sc, sc.options[+b.dataset.i])));
    bind("skip", skip);
  }

  function choose(sc, opt) {
    const res = E.applyOption(state, S, sc, opt);
    updateReceiptCount();
    const eff = E.statusEffects(state);
    show(`${hud()}
      <section class="card"><h2>${esc(sc.title)}</h2>
        ${res.because && res.because.length ? `<div class="because"><b>What changed it:</b><ul>${res.because.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>` : ""}
        ${S.why && S.why[sc.id + "." + opt.id] ? `<p class="why"><b>Why:</b> ${esc(S.why[sc.id + "." + opt.id])}</p>` : ""}
        ${opt.result ? `<div class="result"><p>${esc(opt.result)}</p><p class="notes">${esc(res.notes.join(" · "))}</p></div>` : `<p class="notes">${esc(res.notes.join(" · "))}</p>`}
        ${sc.epiphany ? `<div class="epiphany"><b>Epiphany: ${esc(sc.epiphany.name)}</b><br>${esc(sc.epiphany.text)}</div>` : ""}
        ${sc.reveal ? `<div class="reveal"><div class="then">${esc(sc.reveal.then)}</div><div class="now">${esc(sc.reveal.now)}</div></div>` : ""}
        ${sc.receipts && sc.receipts.length ? `<p class="muted">Receipts unlocked: ${sc.receipts.map((r) => esc(r.label)).join(", ")}. Open the Receipts drawer to read them.</p>` : ""}
        <button class="primary" id="next">Continue</button></section>`, sc.quiet ? "quiet-scene" : "");
    bind("next", () => { const a = E.advance(state, S); if (a.finished) review(); else if (a.phaseChanged) phaseBanner(); else scene(); });
  }

  function skip() {
    const sums = E.skipPhase(state, S);
    updateReceiptCount();
    show(`${hud()}<section class="card"><h2>What Matt did</h2><p class="muted">The same moments, the way they actually went.</p>
      ${sums.map((x) => `<div class="card"><h3>${esc(x.scene.title)} <span class="date">${esc(x.scene.date)}</span></h3>${promptChips(x.scene)}
        ${(x.opt.canonResult || x.opt.result) ? `<p>${esc(x.opt.canonResult || x.opt.result)}</p>` : x.scene.text.map((t) => `<p>${esc(t)}</p>`).join("")}
        ${x.scene.epiphany ? `<div class="epiphany"><b>Epiphany: ${esc(x.scene.epiphany.name)}</b><br>${esc(x.scene.epiphany.text)}</div>` : ""}
        ${x.scene.reveal ? `<div class="reveal"><div class="then">${esc(x.scene.reveal.then)}</div><div class="now">${esc(x.scene.reveal.now)}</div></div>` : ""}
        ${photoHtml(x.scene.photo)}${clipHtml(x.scene.clip)}</div>`).join("")}
      <button class="primary" id="next">Continue</button></section>`);
    bind("next", () => { if (state.idx >= S.scenes.length) review(); else phaseBanner(); });
  }

  function review() {
    const eff = E.statusEffects(state), lean = E.leaning(state);
    const leanText = { people: "You leaned toward people.", systems: "You leaned toward systems.", tasks: "You leaned toward getting tasks done.", balanced: "You split your time between people, tasks and systems." }[lean];
    const mt = E.newState(S); while (mt.idx < S.scenes.length) E.skipPhase(mt, S);
    const chosen = S.scenes.filter((sc) => sc.kind === "choice" && state.done[sc.id]);
    const picks = chosen.map((sc) => { const you = sc.options.find((o) => o.id === state.done[sc.id]), m = E.canonOption(sc); return { title: sc.title, you: you.label, matt: m.label, same: you.id === m.id }; });
    const traitList = chosen.map((sc) => sc.options.find((o) => o.id === state.done[sc.id])).filter((o) => o && o.trait).map((o) => o.trait);
    show(`<section><h2>Season Review</h2>
      <div class="card">${statBars(state.stats)}<div class="chips">${eff.map((e) => `<span class="chip ${e.kind}">${esc(e.name)}</span>`).join("")}</div></div>
      <div class="card"><h3>Your run</h3><p>${leanText}</p></div>
      <div class="card"><h3>The data</h3><p class="big">${esc(S.referral.headline)}</p>
        <p class="muted">${esc(S.referral.note)}</p><p class="quote">${esc(S.referral.jo)}</p></div>
      <div class="card"><h3>Your season next to Matt's</h3>
        <p class="muted">Not a grade.</p>
        <table class="compare"><thead><tr><th></th><th>You</th><th>Matt</th></tr></thead><tbody>
          ${Object.keys(S.statNames).map((k) => `<tr><th scope="row">${esc(S.statNames[k])}</th><td>${state.stats[k]}</td><td>${mt.stats[k]}</td></tr>`).join("")}
        </tbody></table></div>
      <div class="card"><h3>Scene by scene</h3><ul class="runlist">${picks.map((p) => `<li><b>${esc(p.title)}</b><br>You: ${esc(p.you)}<br>Matt: ${esc(p.matt)}${p.same ? ' <span class="chip">same</span>' : ""}</li>`).join("")}</ul>
        <p class="muted">You chose the same path as Matt on ${picks.filter((p) => p.same).length} scenes. A different choice is not a worse one. These are the calls he made with what he knew then.</p></div>
      ${traitList.length ? `<div class="card"><h3>What your traits did</h3><ul>${traitList.map((t) => `<li>${icon(t.id)} <b>${esc(t.note)}</b>: ${esc(S.statNames[t.stat])} +${t.amt}</li>`).join("")}</ul></div>` : ""}
      <div class="card"><h3>Epiphanies</h3><ul>${state.epiphanies.map((e) => `<li><b>${esc(e.name)}</b>: ${esc(e.text)}</li>`).join("")}</ul></div>
      <div class="card"><h3>All receipts (${state.receipts.length})</h3><ul>${state.receipts.map((r) => `<li><b>${esc(r.label)}</b>: ${esc(r.detail)} <small class="muted">(${esc(r.source)})</small></li>`).join("")}</ul></div>
      <div class="card"><h3>Still not solved</h3><p>${esc(S.stillNotSolved)}</p></div>
      <div class="card"><h3>Why I would come back</h3><p>${esc(S.whyReturn)}</p></div>
      <div class="card prose">${S.epilogue.map((t) => `<p class="quote">${esc(t)}</p>`).join("")}</div>
      <div class="stack"><button id="again" class="primary">Play again</button><button id="lin">Read it straight</button>${answersAvailable() ? '<button id="ans">The five answers</button>' : ""}</div></section>`);
    revealOnScroll();
    bind("again", title); bind("lin", () => linear()); bind("ans", answersScreen);
  }

  function revealOnScroll() {
    const calm = settings.motion === "reduce" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !("IntersectionObserver" in window)) return;   // content stays visible when we cannot animate
    const cards = Array.from(main.querySelectorAll(".card")).slice(2);
    cards.forEach((c) => c.classList.add("rv"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const at = cards.indexOf(e.target); cards.slice(0, at + 1).forEach((c) => { c.classList.add("in"); io.unobserve(c); }); } }), { rootMargin: "0px 0px -8% 0px" });
    cards.forEach((c) => io.observe(c));
    setTimeout(() => cards.forEach((c) => c.classList.add("in")), 4000);   // safety net
  }

  /* ---------- linear read-through, no choices, same content ---------- */
  function linear(anchor) {
    $("topbar").hidden = true;
    const phases = S.phases.map((ph, pi) => `<h2 class="phase-banner">${esc(ph.name)}</h2>${S.scenes.filter((s) => s.phase === pi && !s.showIf).map((sc) => {
      const o = E.canonOption(sc);
      return `<article class="card" id="scene-${sc.id}"><div class="scene-head"><h3>${esc(sc.title)}</h3><span class="date">${esc(sc.date)}</span></div>${promptChips(sc)}
        <div class="prose">${sc.text.map((t) => `<p>${esc(t)}</p>`).join("")}${(o.canonResult || o.result) ? `<p><b>What Matt did:</b> ${esc(o.canonResult || o.result)}</p>` : ""}${S.why && S.why[sc.id + "." + o.id] ? `<p class="why"><b>Why:</b> ${esc(S.why[sc.id + "." + o.id])}</p>` : ""}</div>
        ${sc.epiphany ? `<div class="epiphany"><b>${esc(sc.epiphany.name)}</b><br>${esc(sc.epiphany.text)}</div>` : ""}
        ${sc.reveal ? `<div class="reveal"><div class="then">${esc(sc.reveal.then)}</div><div class="now">${esc(sc.reveal.now)}</div></div>` : ""}
        ${photoHtml(sc.photo)}${clipHtml(sc.clip)}
        ${sc.receipts && sc.receipts.length ? `<ul>${sc.receipts.map((r) => `<li><b>${esc(r.label)}</b>: ${esc(r.detail)} <small class="muted">(${esc(r.source)})</small></li>`).join("")}</ul>` : ""}</article>`;
    }).join("")}`).join("");
    show(`<section><h1>Read it straight</h1><p class="muted">The whole season, no choices, in order.</p>${phases}
      <div class="card"><h3>The data</h3><p class="big">${esc(S.referral.headline)}</p><p class="muted">${esc(S.referral.note)}</p><p class="quote">${esc(S.referral.jo)}</p></div>
      <div class="card"><h3>Still not solved</h3><p>${esc(S.stillNotSolved)}</p></div>
      <div class="card"><h3>Why I would come back</h3><p>${esc(S.whyReturn)}</p></div>
      <div class="card">${S.epilogue.map((t) => `<p class="quote">${esc(t)}</p>`).join("")}</div>
      <button id="back" class="primary">Back to title</button></section>`);
    bind("back", title);
    if (anchor) { const el = document.getElementById("scene-" + anchor); if (el) el.scrollIntoView(); }
  }

  function answersScreen() {
    $("topbar").hidden = true;
    const preview = ANSWERS.approved ? "" : `<div class="epiphany"><b>Preview only.</b> Not approved, so this page is hidden on the public build. Items marked draft are not final.</div>`;
    show(`<section><h1>The five answers</h1><p class="muted">The five application prompts, answered in writing. The scenes behind each answer are linked.</p>${preview}
      ${ANSWERS.items.map((it) => {
        const scenes = S.scenes.filter((s) => (s.answers || []).includes(it.n));
        return `<article class="card"><h2>${it.n}. ${esc(it.title)}</h2>${it.status === "draft" && !ANSWERS.approved ? `<p class="chip debuff">Draft</p>` : ""}
          <div class="prose">${it.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          ${scenes.length ? `<p class="muted">In the game: ${scenes.map((s) => esc(s.title)).join(", ")}.</p><button class="goscene" data-scene="${scenes[0].id}">Read these scenes</button>` : ""}</article>`;
      }).join("")}
      <button id="back" class="primary">Back</button></section>`);
    main.querySelectorAll(".goscene").forEach((b) => b.addEventListener("click", () => linear(b.dataset.scene)));
    bind("back", title);
  }

  function settingsScreen(back) {
    show(`<section><h2>Settings</h2>
      <div class="settings-row"><span>Larger text</span><button id="sSize">${settings.size === "large" ? "On" : "Off"}</button></div>
      <div class="settings-row"><span>Color theme</span><button id="sTheme">${settings.theme === "light" ? "Light" : settings.theme === "dark" ? "Dark" : "Match device"}</button></div>
      <div class="settings-row"><span>Reduce motion</span><button id="sMotion">${settings.motion === "reduce" ? "On" : "Off"}</button></div>
      <div class="settings-row"><span>Show which prompt each scene answers</span><button id="sTags">${S.promptTagsOff ? "Off" : "On"}</button></div>
      <p><button id="sBack" class="primary">Back</button></p></section>`);
    bind("sSize", () => { settings.size = settings.size === "large" ? "normal" : "large"; saveSettings(); settingsScreen(back); });
    bind("sTheme", () => { settings.theme = settings.theme === "auto" ? "light" : settings.theme === "light" ? "dark" : "auto"; saveSettings(); settingsScreen(back); });
    bind("sMotion", () => { settings.motion = settings.motion === "reduce" ? "auto" : "reduce"; saveSettings(); settingsScreen(back); });
    bind("sTags", () => { S.promptTagsOff = !S.promptTagsOff; settingsScreen(back); });
    bind("sBack", back);
  }

  function credits() {
    show(`<section><h2>Credits</h2><div class="card prose"><p>Story, choices and the real fall: Matt Hang.</p><p>Thanks to the RAs, CDs and residents who were around for all of it.</p></div><button class="primary" id="b">Back</button></section>`);
    bind("b", title);
  }

  /* ---------- receipts drawer ---------- */
  function updateReceiptCount() { $("receiptCount").textContent = state ? state.receipts.length : 0; }
  function openDrawer() {
    const list = state ? state.receipts : [];
    $("receiptList").innerHTML = list.length ? list.map((r) => `<li><b>${esc(r.label)}</b>${esc(r.detail)}<br><small>Source: ${esc(r.source)}</small></li>`).join("") : `<li class="muted">Nothing unlocked yet. Receipts appear as you play.</li>`;
    lastFocus = document.activeElement; syncDisplayButtons(); $("drawer").hidden = false; $("closeDrawer").focus();
  }
  let lastFocus = null;
  function closeDrawer() { const was = !$("drawer").hidden; $("drawer").hidden = true; if (was && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} lastFocus = null; } }
  $("btnReceipts").addEventListener("click", () => ($("drawer").hidden ? openDrawer() : closeDrawer()));
  $("closeDrawer").addEventListener("click", closeDrawer);
  function syncDisplayButtons() { $("dSize").textContent = settings.size === "large" ? "On" : "Off"; $("dMotion").textContent = settings.motion === "reduce" ? "On" : "Off"; }
  $("dSize").addEventListener("click", () => { settings.size = settings.size === "large" ? "normal" : "large"; saveSettings(); syncDisplayButtons(); });
  $("dMotion").addEventListener("click", () => { settings.motion = settings.motion === "reduce" ? "auto" : "reduce"; saveSettings(); syncDisplayButtons(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  loadSettings();
  title();
})();
