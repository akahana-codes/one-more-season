(function () {
  const S = STORY, E = Engine;
  const $ = (id) => document.getElementById(id);
  const main = $("main");
  let state = null;
  let shown = {}, prevStats = null;   // last bar widths on screen, so bars glide from old to new
  let settings = { size: "normal", motion: "auto", theme: "auto", tagsOff: false };

  /* ---------- settings (localStorage is optional) ---------- */
  function loadSettings() { try { const v = JSON.parse(localStorage.getItem("hra-settings")); if (v) settings = Object.assign(settings, v); } catch (e) {} applySettings(); }
  function saveSettings() { try { localStorage.setItem("hra-settings", JSON.stringify(settings)); } catch (e) {} applySettings(); }
  function applySettings() {
    document.documentElement.dataset.size = settings.size; S.promptTagsOff = !!settings.tagsOff;
    document.documentElement.dataset.motion = settings.motion === "reduce" ? "reduce" : "";
    if (settings.theme === "light" || settings.theme === "dark") document.documentElement.dataset.theme = settings.theme; else delete document.documentElement.dataset.theme;
  }

  /* ---------- last run: kept on this device only, so a replay can show what changed ---------- */
  let lastRun = null, runSaved = false;
  const RUN_KEY = "hra-last-run";
  function readRun() { try { const v = JSON.parse(localStorage.getItem(RUN_KEY)); return v && v.done && typeof v.done === "object" ? v.done : null; } catch (e) { return null; } }
  function saveRun() { if (runSaved) return; runSaved = true; const done = {}; S.scenes.forEach((sc) => { if (sc.kind === "choice" && state.done[sc.id] && !state.skipped[sc.id]) done[sc.id] = state.done[sc.id]; }); if (Object.keys(done).length) try { localStorage.setItem(RUN_KEY, JSON.stringify({ done })); } catch (e) {} }
  function clearRun() { lastRun = null; try { localStorage.removeItem(RUN_KEY); } catch (e) {} }
  /* ---------- a run in progress: saved on this device at every page, so a refresh or the browser's Back button does not lose it ---------- */
  const PROG_KEY = "hra-progress", BUILD = typeof GAME_VERSION !== "undefined" ? GAME_VERSION.id : "";
  /* at: the page Continue opens ("part", "scene" or "review"). st: the state to resume, when it is not the current one. */
  function saveProgress(at, st) { try { localStorage.setItem(PROG_KEY, JSON.stringify({ build: BUILD, at, state: st || state, lastRun, runSaved, hours: hourTotals })); } catch (e) {} }
  function clearProgress() { try { localStorage.removeItem(PROG_KEY); } catch (e) {} }
  /* null when there is nothing to resume, or it came from another build (its scenes may have changed). */
  function readProgress() {
    try {
      const v = JSON.parse(localStorage.getItem(PROG_KEY)), s = v && v.state;
      if (!s || v.build !== BUILD || !["part", "scene", "review"].includes(v.at) || !Number.isInteger(s.idx) || s.idx < 0) return null;
      if (!Object.keys(S.statNames).every((k) => Number.isFinite(s.stats[k])) || (v.at !== "review" && !S.scenes[s.idx])) return null;
      return v;
    } catch (e) { return null; }
  }
  function resume() {
    const v = readProgress(); if (!v) return title();
    try {
      state = v.state; lastRun = v.lastRun || null; runSaved = !!v.runSaved; shown = {};
      Object.keys(hourTotals).forEach((k) => delete hourTotals[k]); Object.assign(hourTotals, v.hours);
      $("topbar").hidden = false; updateReceiptCount();
      if (v.at === "review") review(); else if (v.at === "part") phaseBanner(); else scene();
    } catch (e) { clearProgress(); title(); }   // a damaged save never blocks a new run
  }
  /* The option picked in this scene last time, or null (new scene, skipped, or the option no longer exists). */
  const lastPick = (sc) => (lastRun && sc.kind === "choice" && sc.options.find((o) => o.id === lastRun[sc.id])) || null;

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
    stash = null;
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
    state = null; shown = {}; prevStats = null; $("topbar").hidden = true; const saved = !!readProgress();
    show(`<section class="title-screen">
      <figure class="title-photo"><img src="${esc(S.cover.src)}" width="752" height="501" alt="${esc(S.cover.alt)}" loading="eager"><figcaption>${esc(S.cover.caption)}</figcaption></figure>
      <div class="cover">
      <p class="tagline">Fall 2026 &middot; Residence Life</p>
      <h1>${esc(S.title)}</h1>
      <p class="subtitle">${esc(S.subtitle)} <span class="byline">by ${esc(S.byline)}</span></p>
      <p class="lede">${esc(S.lede)}</p>
      <p class="meta">Three parts, ${E.runLength(S).min} to ${E.runLength(S).max} short scenes, depending on your choices. About 15 minutes to play.${answersAvailable() ? " In a hurry? At a glance takes about 3." : ""} No score, no login.</p>
      <div class="menu">
        <div class="start-row">${saved ? '<button class="primary" id="continue">Continue</button>' : ""}<button${saved ? "" : ' class="primary"'} id="begin">Begin</button>${answersAvailable() ? '<button id="glance">At a glance</button>' : ""}</div>
        <p class="linkrow"><button id="linear">Read it straight</button>${answersAvailable() ? '<button id="answers">The five answers</button>' : ""}</p>
        <p class="linkrow foot"><button id="outside">Outside the hall</button><button id="howto">How this works</button><button id="settings">Settings</button><button id="credits">Credits</button></p>
      </div>      </div></section>`);
    bind("continue", resume); bind("begin", () => intro()); bind("linear", () => linear()); bind("glance", () => glanceScreen(title)); bind("answers", () => answersScreen(title)); bind("outside", () => outsideScreen(title)); bind("howto", () => tutorial(title)); bind("settings", () => settingsScreen(title)); bind("credits", credits);
  }

  /* ---------- shared page pieces ---------- */
  const entry = (label, inner, cls) => `<section class="entry${cls ? " " + cls : ""}"><h3 class="entry-label">${esc(label)}</h3>${inner}</section>`;
  /* sheet(): every screen is a page of the log. solo = no margin column (text-only pages). */
  const sheet = (label, date, inner, o) => { o = o || {}; const m = o.margin ? `<aside class="margin ${o.marginAfter ? "after" : "before"}" aria-label="Margin">${o.margin}</aside>` : ""; return `<article class="log-page${o.solo ? " solo" : ""}${o.cls ? " " + o.cls : ""}">${logTop(label, date, o.back)}${o.vitals || ""}${o.marginAfter ? "" : m}<div class="log-body">${inner}</div>${o.marginAfter ? m : ""}</article>`; };
  const receiptNotes = (list) => `<ul class="notes-list">${list.map((r) => `<li><span class="tab">${esc(r.source)}</span><b>${esc(r.label)}</b> ${esc(r.detail)}</li>`).join("")}</ul>`;

  function tutorial(back) {   // a reference page: Begin goes straight to the stat line, which teaches the core rule
    show(sheet("Duty log", "How this works", `<h2 class="entry-title">How this works</h2>
      ${S.tutorial.map((c) => entry(c.h, `<p>${esc(c.t)}</p>`)).join("")}
      <div class="page-actions"><button class="primary" id="tback">${back === title ? "Back to the title" : "Back"}</button></div>`, { solo: true, back: "tback" }));
    bind("tback", back);
  }

  function intro(same) {   // same: back from How this works, keep this run and its traits
    if (!same) { state = E.newState(S, Math.floor(Math.random() * 8)); state.skipped = {}; lastRun = readRun(); runSaved = false; shown = {}; Object.keys(hourTotals).forEach((k) => delete hourTotals[k]); }   // a new run starts its own Hours strip
    $("topbar").hidden = false; updateReceiptCount();
    const traits = `<div class="block"><span class="note-label">Traits</span><p class="small">Each one nudges a stat when it fits the moment.</p><ul class="traits">${S.traits.map((t) => `<li>${icon(t.id)}<b>${esc(t.label)}</b> ${esc(t.blurb)}</li>`).join("")}</ul></div>`;
    show(sheet("Duty log", "First entry \u00b7 August", `<h2 class="entry-title">August stat line</h2>
      <div class="prose ruled">${S.intro.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
      <p class="muted small">Capacity is your energy. It also sets how many Hours you get next part.</p>
      <div class="page-actions"><button class="primary" id="start">Start the season</button><button id="rules">How this works</button></div>`, { vitals: vitals(), margin: traits, marginAfter: true }));
    bind("start", () => phaseBanner()); bind("rules", () => tutorial(() => intro(true)));
  }

  /* What was left when a part ended. */
  function keptNote(p) {
    if (p < 0 || state.kept[p] === undefined) return "";
    const n = state.kept[p];
    return `<p class="notes">${n ? `You kept ${n} Hour${n > 1 ? "s" : ""} for yourself in Part ${p + 1}: Capacity +${n * E.KEPT_CAPACITY}` : `You kept no Hours for yourself in Part ${p + 1}`}</p>`;
  }
  /* Where the Hours went, next to Matt's. Game numbers, not a record of real time. */
  function hoursEntry(mt) {
    const rows = [["Given to the work and the people", state.given, mt.given], ["Kept for yourself", E.keptTotal(state), E.keptTotal(mt)], ["Borrowed from yourself", state.borrowed, mt.borrowed]];
    return entry("Where your Hours went", `<table class="compare hours-table"><thead><tr><th></th><th><i class="mk you" aria-hidden="true"></i>You</th><th><i class="mk matt" aria-hidden="true"></i>Matt</th></tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table><p class="muted small">These are Hours in the game, not a record of real time.</p>`);
  }

  function phaseBanner() {
    saveProgress("part");
    const sc = E.currentScene(state, S), ph = S.phases[sc.phase], pr = E.phaseProgress(state, S);
    const n = pr.min === pr.max ? String(pr.max) : pr.min + " to " + pr.max;
    const note = `<div class="block"><span class="note-label">Part</span><p class="part-num">${sc.phase + 1}<span> of ${S.phases.length}</span></p></div>
      <div class="block"><span class="note-label">Entries</span><p>${n}</p></div>
      <div class="block"><span class="note-label">Hours</span><p>${state.hours}</p></div>`;
    show(sheet("Duty log", `Part ${sc.phase + 1} of ${S.phases.length}`, `<h2 class="part-title">${esc(ph.name.replace(" \u2013", "\u00a0\u2013"))}</h2><p class="part-sub">${esc(ph.sub)}</p>${keptNote(sc.phase - 1)}${state.budgetNote ? `<p class="notes">${esc(state.budgetNote)}</p>` : ""}
      <div class="page-actions"><button class="primary" id="go">Open Part ${sc.phase + 1}</button></div>`, { cls: "page-turn part-page", margin: note }));
    bind("go", scene);
  }

  /* Vitals: the log page header. Words and numbers, not meters. prev (optional) adds ink-style deltas. */
  const hourTotals = {};
  const vword = (v) => (v <= 35 ? "low" : v <= 50 ? "holding" : "steady");
  function weekStrip(before) {   // before: Hours left ahead of this choice, so the ones just spent can be marked
    const ph = state.idx < S.scenes.length ? S.scenes[state.idx].phase : "x";
    hourTotals[ph] = Math.max(hourTotals[ph] || 0, state.hours);
    const tot = hourTotals[ph], left = state.hours;
    const blocks = Array.from({ length: tot }, (_, i) => `<i class="${i < tot - left ? "spent" + (before !== undefined && i >= tot - before ? " now" : "") : "free"}"></i>`).join("");
    return `<div class="week" role="img" aria-label="Hours this part: ${left} left of ${tot}"><span class="week-label">Hours</span><span class="week-blocks">${blocks}</span><span class="week-n">${left} left</span></div>`;
  }
  function vitals(prev, noWeek, before) {
    const eff = E.statusEffects(state);
    const items = Object.keys(S.statNames).map((k) => {
      const v = state.stats[k], d = prev ? v - prev[k] : 0;
      const delta = d ? `<span class="d ${d > 0 ? "up" : "down"}"><span aria-hidden="true">${d > 0 ? "+" : "−"}${Math.abs(d)}</span><span class="sr-only">${d > 0 ? "up" : "down"} ${Math.abs(d)}</span></span>` : "";
      return `<div class="v" data-level="${lvl(v)}"><dt>${S.statNames[k].replace(" Health", '<span class="wide-word"> Health</span>')}</dt><dd>${v}<span class="word">${vword(v)}</span>${delta}</dd></div>`;
    }).join("");
    return `<div class="vitals" role="group" aria-label="Vitals"><dl>${items}</dl>${noWeek ? "" : weekStrip(before)}${eff.length ? `<p class="status"><b>Status:</b> ${eff.map((e) => `${esc(e.name)}: ${esc(e.text)}`).join(" ")}</p>` : ""}</div>`;
  }
  /* back: id of the page's own Back button. Long reading pages repeat it in a header that stays on screen. */
  const logTop = (label, date, back) => `<div class="log-top${back ? " stays" : ""}">${back ? `<button class="ghost topback" data-for="${back}">Back</button>` : `<span class="log-label">${esc(label)}</span>`}<span class="log-date">${esc(date || "")}</span></div>`;

  /* The date, written large in the margin. "Aug 22, 6:00 AM" splits into month, day, time; "Fall" stays one word. */
  function dateMark(d, cls) {
    const m = /^([A-Z][a-z]+) (\d+(?:\u2013\d+)?)(?:, (.+))?$/.exec(d || "");
    return `<div class="block datemark${cls ? " " + cls : ""}">${m ? `<span class="note-label">${esc(m[1])}</span> <span class="day">${esc(m[2])}</span>${m[3] ? ` <span class="time">${esc(m[3])}</span>` : ""}` : `<span class="note-label">Date</span> <span class="day word">${esc(d || "")}</span>`}</div>`;
  }
  const promptLine = (sc) => (S.promptTagsOff || !(sc.answers || []).length ? "" : `<p class="prompt-note">Answers: ${(sc.answers || []).map((n) => esc(S.promptNames[n])).join(" / ")}</p>`);
  function photoHtml(p) { if (p && p.screen) return `<figure class="screen"><a href="${esc(p.src)}" target="_blank" rel="noopener"><img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy"></a><figcaption>${esc(p.caption || "")} <a href="${esc(p.src)}" target="_blank" rel="noopener">Open full size<span class="sr-only"> in a new tab</span></a></figcaption></figure>`;
    return p && p.src ? `<figure><img src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>` : ""; }
  function clipHtml(c) { return c && c.url ? `<p class="clipbtn"><a href="${esc(c.url)}" target="_blank" rel="noopener"><button type="button">Watch: ${esc(c.label)}</button></a></p>` : ""; }

  function scene() {
    const sc = E.currentScene(state, S);
    if (!sc) return review();
    E.markSeen(state, sc); saveProgress("scene");
    const pr = E.phaseProgress(state, S);
    const note = S.promptTagsOff || !(sc.answers || []).length ? "" : `<div class="block"><span class="note-label">Answers prompt</span><p class="prompt-note">${(sc.answers || []).map((n) => esc(S.promptNames[n])).join(" / ")}</p></div>`;
    const costs = sc.options.some((o) => E.optionInfo(state, sc, o).hours > 0);   // free choices say so only next to ones that cost
    const opts = sc.options.map((o, i) => {
      const inf = E.optionInfo(state, sc, o);
      const over = inf.hours - state.hours;   // more than the player has left
      const meta = inf.locked ? inf.reason : (inf.hours ? `Costs ${inf.hours} Hour${inf.hours > 1 ? "s" : ""}${inf.hours !== (o.hours || 0) ? ` (usually ${o.hours})` : ""}, ${over > 0 ? `borrows ${over} from yourself` : "leaves " + -over}` : costs ? "No Hours" : "");
      return `<button data-i="${i}"${inf.locked ? ' disabled aria-disabled="true"' : ""}><span class="box" aria-hidden="true">${icon("trust")}</span><span><span class="opt-label">${esc(o.label)}</span>${meta ? `<span class="opt-meta">${esc(meta)}</span>` : ""}</span></button>`;
    }).join("");
    const beat = sc.kind === "beat";   // nothing to decide: a plain button, no box to initial
    show(`<article class="log-page">${logTop("Duty log", "Part " + (sc.phase + 1) + " \u00b7 Entry " + pr.pos)}${vitals()}
      <aside class="margin before" aria-label="Margin">${dateMark(sc.date)}${note}</aside>
      <div class="log-body"><h2 class="entry-title">${esc(sc.title)}</h2>
        <div class="spread${sc.photo && sc.photo.src ? " has-photo" : ""}"><div class="spread-main">
        <div class="prose ruled">${E.sceneText(state, sc).map((t) => `<p>${esc(t)}</p>`).join("")}${clipHtml(sc.clip)}</div>
        <div class="options${beat ? " go-on" : ""}">${beat ? `<button class="primary" data-i="0">${esc(sc.options[0].label)}</button>` : opts}</div>
        ${sc.kind === "choice" ? `<div class="skipbar"><button class="ghost" id="skip">What did Matt do? (skip to next part)</button></div>` : ""}</div>
        ${photoHtml(sc.photo)}</div></div></article>`, sc.quiet ? "quiet-scene" : "");
    main.querySelectorAll(".options button").forEach((b) => b.addEventListener("click", () => choose(sc, sc.options[+b.dataset.i])));
    bind("skip", skip);
  }

  function choose(sc, opt) {
    const prev = Object.assign({}, state.stats), before = state.hours, was = lastPick(sc);
    const res = E.applyOption(state, S, sc, opt);
    const ahead = JSON.parse(JSON.stringify(state)), to = E.advance(ahead, S);   // the choice is made: Continue opens the entry after it
    saveProgress(to.finished ? "review" : to.phaseChanged ? "part" : "scene", ahead);
    updateReceiptCount();
    const said = opt.result || (sc.kind === "beat" && !sc.photo ? E.sceneText(state, sc).slice(-1)[0] : "");   // no result and no photo: carry the scene's last line, so the page is not empty
    const matts = E.canonOption(sc, state) === opt;   // Matt's initials go only on what Matt did
    const whyText = S.why && S.why[sc.id + "." + opt.id];
    const ledger = res.notes.map((n) => { const m = /^(.*?)\s([+-]\d+)$/.exec(n); return m ? `<li><span>${esc(m[1])}</span><span>${m[2].replace("-", "−")}</span></li>` : `<li><span>${esc(n)}</span></li>`; }).join("");
    show(`<article class="log-page result-page">${logTop("Duty log", sc.date)}${vitals(prev, false, before)}
      <div class="log-body"><h2 class="entry-title">${esc(sc.title)}</h2>
        <div class="spread${sc.photo && sc.photo.src ? " has-photo" : ""}"><div class="spread-main">
        ${sc.kind === "beat" ? "" : `<div class="chosen"><span class="box" aria-hidden="true">${matts ? "MH" : icon("trust")}</span><span class="what">${esc(opt.label)}</span>${matts ? '<span class="stamp">Initialed</span>' : ""}</div>`}
        ${said ? `<div class="result"><p>${esc(said)}</p></div>` : ""}
        ${sc.reveal ? `<div class="reveal"><div class="then">${esc(sc.reveal.then)}</div><div class="now">${esc(sc.reveal.now)}</div></div>` : ""}
        <div class="page-actions"><button class="primary" id="next">Next entry</button></div>
        ${sc.receipts && sc.receipts.length ? `<div class="filed"><span class="muted small">Receipts filed: ${sc.receipts.map((r) => esc(r.label)).join(", ")}.</span> <button class="textlink" id="rcOpen">Open Receipts to read them</button></div>` : ""}</div>
        ${photoHtml(sc.photo)}</div></div>
      <aside class="margin after" aria-label="Notes in the margin">
        ${dateMark(sc.date, "wide-only")}
        ${ledger ? `<div class="block"><span class="note-label">Ledger</span><ul class="ledger">${ledger}</ul></div>` : ""}
        ${res.because && res.because.length ? `<div class="because block"><span class="note-label">What changed it</span><ul>${res.because.map((b, i) => `<li>${esc(b)}${res.cf && res.cf[i] ? ` <span class="cf">From ${esc(res.cf[i])}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
        ${whyText ? `<p class="why"><b>Why</b>${esc(whyText)}</p>` : ""}
        ${was ? `<div class="block echo"><span class="note-label">Last run</span><p>${was.id === opt.id ? "The same choice." : esc(was.label)}</p></div>` : ""}
        ${E.earns(state, sc, opt) ? `<div class="epiphany"><b>Epiphany: ${esc(sc.epiphany.name)}</b>${esc(sc.epiphany.text)}</div>` : ""}
        ${sc.m && opt.id === E.canonOption(sc, state).id ? `<p class="mnote block">\u201c${esc(sc.m)}\u201d <span>M.</span></p>` : ""}</aside></article>`, sc.quiet ? "quiet-scene" : "");
    setTimeout(() => { const sr = $("sr"); if (sr) sr.textContent = sc.title + ". " + (sc.kind === "beat" ? "" : "You chose: " + opt.label + ". ") + (opt.result || ""); }, 60);   // the title alone would repeat what was just read
    bind("rcOpen", openReceipts);
    bind("next", () => { const a = E.advance(state, S); if (a.finished) review(); else if (a.phaseChanged) phaseBanner(); else scene(); });
  }

  function skip() {
    const sums = E.skipPhase(state, S);
    sums.forEach((x) => { state.skipped[x.scene.id] = true; }); saveProgress(state.idx >= S.scenes.length ? "review" : "part");
    updateReceiptCount();
    show(sheet("Duty log", "Matt's entries", `<h2 class="entry-title">What Matt did</h2><p class="muted">The same moments, the way they actually went.</p>
      ${sums.map((x) => `<section class="entry"><h3 class="entry-label">${esc(x.scene.title)} · ${esc(x.scene.date)}</h3>${promptLine(x.scene)}
        ${(x.scene.canonResult || x.opt.result) ? `<p>${esc(x.scene.canonResult || x.opt.result)}</p>` : E.sceneText(null, x.scene).map((t) => `<p>${esc(t)}</p>`).join("")}
        ${x.scene.epiphany ? `<div class="epiphany"><b>Epiphany: ${esc(x.scene.epiphany.name)}</b>${esc(x.scene.epiphany.text)}</div>` : ""}
        ${x.scene.reveal ? `<div class="reveal"><div class="then">${esc(x.scene.reveal.then)}</div><div class="now">${esc(x.scene.reveal.now)}</div></div>` : ""}
        ${photoHtml(x.scene.photo)}${clipHtml(x.scene.clip)}</section>`).join("")}
      <div class="page-actions"><button class="primary" id="next">Continue</button></div>`, { solo: true, vitals: vitals() }));
    bind("next", () => { if (state.idx >= S.scenes.length) review(); else phaseBanner(); });
  }

  /* Reverberations: earlier choices that came back, as log cross-references. Mechanical only. */
  function reverbHtml() {
    const rv = E.reverberations(state, S);
    if (!rv.length) return `<p class="muted">Nothing from earlier choices came back this run. A different run would have different echoes.</p>`;
    return `<p class="muted">Where an earlier choice, or how you were running, changed something later.</p><ol class="reverb">${rv.map((g) => `<li>${g.from ? `<span class="from"><span class="when">${g.from.date ? "From " + esc(g.from.date) : "From"}</span> ${esc(g.from.title)}${g.from.text ? ": " + esc(g.from.text) : ""}</span>` : ""}${g.effects.map((x) => `<span class="to"><span class="when">${esc(x.date || "then")}</span> ${esc(x.title)}: ${esc(x.note)}</span>`).join("")}</li>`).join("")}</ol>`;
  }

  /* What changed since the last run, for entries the player chose in both runs. */
  function sinceLastRun() {
    const both = S.scenes.filter((sc) => state.done[sc.id] && !state.skipped[sc.id] && lastPick(sc));
    if (!both.length) return "";
    const diff = both.filter((sc) => state.done[sc.id] !== lastPick(sc).id);
    return fold(`Since your last run on this device: ${diff.length} of ${both.length} different`, 0, diff.length ? `<ul class="runlist">${diff.map((sc) => `<li><b>${esc(sc.title)}</b><span class="pick"><span class="who">Last run</span> ${esc(lastPick(sc).label)}</span><span class="pick"><span class="who">This run</span> ${esc(sc.options.find((o) => o.id === state.done[sc.id]).label)}</span></li>`).join("")}</ul>` : "<p>The same choices both times.</p>");
  }
  const wrappedHtml = () => entry("Fall 2026, wrapped", `<dl class="nums">${S.wrapped.numbers.map((n) => `<div><dd>${esc(n.value)}</dd><dt>${esc(n.label)}</dt></div>`).join("")}</dl>${S.wrapped.lines.map((t) => `<p>${esc(t)}</p>`).join("")}`);

  function outsideScreen(back) {
    show(sheet("Duty log", "Outside the hall", `<h1 class="entry-title">Outside the hall</h1><p class="muted">${esc(S.outside.intro)}</p>
      ${S.outside.roles.map((r) => entry(r.name, `<p><b>${esc(r.role)}</b></p><p>${esc(r.did)}</p><p class="muted">${esc(r.met)}</p>`)).join("")}
      <div class="page-actions"><button id="oback" class="primary">Back</button></div>`, { solo: true, back: "oback" }));
    bind("oback", back);
  }

  /* Season Review: the last pages of the log. One sheet, entries separated by rules. */
  /* A closed row in the Season Review; opens in place. Printing opens them all. */
  const fold = (label, n, inner) => `<details class="fold"><summary>${esc(label)}${n ? ` <span class="muted">(${n})</span>` : ""}</summary><div>${inner}</div></details>`;
  window.addEventListener("beforeprint", () => document.querySelectorAll("details.fold").forEach((d) => { d.open = true; }));

  function review() {
    $("topbar").hidden = false;   // the reading pages hide it
    const since = sinceLastRun();
    saveRun(); saveProgress("review");
    const lean = E.leaning(state);
    const leanText = { people: "You leaned toward people.", systems: "You leaned toward systems.", tasks: "You leaned toward work.", balanced: "You split your time between people, work and systems." }[lean];
    const mt = E.newState(S, state.profile); while (mt.idx < S.scenes.length) E.skipPhase(mt, S);
    const chosen = S.scenes.filter((sc) => sc.kind === "choice" && state.done[sc.id]);
    const picks = chosen.map((sc) => { const you = sc.options.find((o) => o.id === state.done[sc.id]), m = E.canonOption(sc, state); return { title: sc.title, you: you.label, matt: m.label, same: you.id === m.id }; });
    const traitList = chosen.map((sc) => sc.options.find((o) => o.id === state.done[sc.id])).filter((o) => o && o.trait).map((o) => o.trait);
    show(sheet("Duty log", "End-of-semester summary · Fall 2026", `<h2 class="entry-title">Season Review</h2>
      ${entry("Your run", `<p>${leanText} Your numbers are next to Matt's. Not a grade.</p><table class="compare"><thead><tr><th></th><th><i class="mk you" aria-hidden="true"></i>You</th><th><i class="mk matt" aria-hidden="true"></i>Matt</th><td class="track" aria-hidden="true"></td></tr></thead><tbody>
        ${Object.keys(S.statNames).map((k) => `<tr><th scope="row">${esc(S.statNames[k])}</th><td>${state.stats[k]}</td><td>${mt.stats[k]}</td><td class="track" aria-hidden="true"><span class="line"><i class="mk matt" style="left:${mt.stats[k]}%"></i><i class="mk you" style="left:${state.stats[k]}%"></i></span></td></tr>`).join("")}</tbody></table>`)}
      ${wrappedHtml()}
      ${entry("The data", `<p class="big">${esc(S.referral.headline)}</p>`)}
      ${hoursEntry(mt)}
      ${entry("Still not solved", `<p>${esc(S.stillNotSolved)}</p>`)}
      ${entry("Why I would come back", `<p>${esc(S.whyReturn)}</p>`)}
      <section class="entry closing">${S.epilogue.map((t) => `<p class="quote">${esc(t)}</p>`).join("")}</section>
      <div class="page-actions">${answersAvailable() ? '<button id="ans" class="primary">The five answers</button>' : ""}<button id="lin">Read it straight</button><button id="out">Outside the hall</button><button id="again"${answersAvailable() ? "" : ' class="primary"'}>Play again</button></div>
      ${entry("The full log", [
        fold("Scene by scene", picks.length, `<ul class="runlist">${picks.map((p) => `<li${p.same ? ' class="same"' : ""}><b>${esc(p.title)}</b>${p.same ? `<span class="pick"><span class="who">You and Matt</span> ${esc(p.you)} <span class="stamp small">Same</span></span>` : `<span class="pick"><span class="who">You</span> ${esc(p.you)}</span><span class="pick"><span class="who">Matt</span> ${esc(p.matt)}</span>`}</li>`).join("")}</ul>
        <p class="muted">You chose the same path as Matt on ${picks.filter((p) => p.same).length} scenes. A different choice is not a worse one. These are the calls he made with what he knew then.</p>`),
        since,
        fold("Choices that came back", 0, reverbHtml()),
        traitList.length ? fold("What your traits did", traitList.length, `<ul class="plain">${traitList.map((t) => `<li>${icon(t.id)} <b>${esc(t.note)}</b>: ${esc(S.statNames[t.stat])} +${t.amt}</li>`).join("")}</ul>`) : "",
        state.epiphanies.length ? fold("Epiphanies", state.epiphanies.length, `<ul class="plain cols">${state.epiphanies.map((e) => `<li><b>${esc(e.name)}</b><span class="sr-only">: </span>${esc(e.text)}</li>`).join("")}</ul>`) : "",
        fold("Receipts", state.receipts.length, receiptNotes(state.receipts))
      ].join(""))}`, { solo: true, cls: "summary page-turn", vitals: vitals(null, true) }));
    bind("again", () => { clearProgress(); title(); }); bind("lin", () => linear(null, review)); bind("out", () => outsideScreen(review)); bind("ans", () => answersScreen(review));
  }

  /* ---------- linear read-through, no choices, same content ---------- */
  /* back: where the reader came from, so a finished run is not lost. */
  function linear(anchor, back) {
    back = back || title;
    $("topbar").hidden = true;
    const phases = S.phases.map((ph, pi) => `<h2 class="phase-head" id="part-${pi}" tabindex="-1">${esc(ph.name)}</h2>${S.scenes.filter((s) => s.phase === pi && (s.draw != null || E.canonScenes(S).includes(s.id))).map((sc) => {
      const o = E.canonOption(sc);
      return `<section class="entry" id="scene-${sc.id}"><h3 class="entry-label">${esc(sc.title)} · ${esc(sc.date)}</h3>${promptLine(sc)}
        <div class="prose">${E.sceneText(null, sc).map((t) => `<p>${esc(t)}</p>`).join("")}${(sc.canonResult || o.result) ? `<p><b>What Matt did:</b> ${esc(sc.canonResult || o.result)}</p>` : ""}${S.why && S.why[sc.id + "." + o.id] ? `<p class="muted"><b>Why:</b> ${esc(S.why[sc.id + "." + o.id])}</p>` : ""}</div>
        ${sc.epiphany ? `<div class="epiphany"><b>${esc(sc.epiphany.name)}</b>${esc(sc.epiphany.text)}</div>` : ""}
        ${sc.reveal ? `<div class="reveal"><div class="then">${esc(sc.reveal.then)}</div><div class="now">${esc(sc.reveal.now)}</div></div>` : ""}
        ${photoHtml(sc.photo)}${clipHtml(sc.clip)}
        ${sc.receipts && sc.receipts.length ? receiptNotes(sc.receipts) : ""}</section>`;
    }).join("")}`).join("");
    show(sheet("Duty log", "The whole season, in order", `<h1 class="entry-title">Read it straight</h1><p class="muted">The whole season, no choices, in order.</p><nav class="linkrow" aria-label="Jump to a part">${S.phases.map((ph, pi) => `<button data-part="${pi}">${esc(ph.name)}</button>`).join("")}</nav>${phases}
      ${entry("The data", `<p class="big">${esc(S.referral.headline)}</p>`)}
      ${wrappedHtml()}
      ${entry("Still not solved", `<p>${esc(S.stillNotSolved)}</p>`)}
      ${entry("Why I would come back", `<p>${esc(S.whyReturn)}</p>`)}
      <section class="entry closing">${S.epilogue.map((t) => `<p class="quote">${esc(t)}</p>`).join("")}</section>
      <div class="page-actions"><button id="back" class="primary">${back === title ? "Back to title" : "Back"}</button></div>`, { solo: true, back: "back" }));
    bind("back", back);
    main.querySelectorAll("[data-part]").forEach((b) => b.addEventListener("click", () => { const h = $("part-" + b.dataset.part); h.focus({ preventScroll: true }); h.scrollIntoView(); }));
    if (anchor) { const el = document.getElementById("scene-" + anchor); if (el) el.scrollIntoView(); }
  }

  /* One-page executive view: verified numbers, the five answers (clamped, full text one tap away), and the photos. */
  /* Whole sentences from the start of an answer, up to about 230 characters: a preview never stops mid-word. */
  function opening(t) {
    let out = "";
    for (const x of String(t).match(/[^.!?]+[.!?]+\s*/g) || [String(t)]) { if (out && (out + x).trim().length > 230) break; out += x; }
    return out.trim();
  }
  const numsHtml = (list) => `<dl class="nums">${list.map((n) => `<div><dd>${esc(n.value)}</dd><dt>${esc(n.label)}</dt></div>`).join("")}</dl>`;

  function glanceScreen(back) {
    $("topbar").hidden = true;
    const g = S.glance || { numbers: [] };
    const photos = S.scenes.filter((sc) => sc.photo && sc.photo.src).map((sc) => sc.photo);
    show(sheet("Duty log", "At a glance", `<h1 class="entry-title">At a glance</h1><p class="muted">${esc(g.intro || "")}</p>
      ${entry("My numbers", numsHtml(S.wrapped.numbers))}
      ${entry("With the team", `${numsHtml(g.numbers)}${g.note ? `<p>${esc(g.note)}</p>` : ""}`)}
      ${entry("The five answers", `${(typeof ANSWERS !== "undefined" && ANSWERS.items ? ANSWERS.items : []).map((it) => `<article class="glance-ans"><h4>${it.n}. ${esc(it.title)}</h4><p>${esc(opening(it.text[0]))}</p></article>`).join("")}<p><button id="gfull">Read the answers in full</button></p>`)}
      ${photos.length ? entry("Photos", `<div class="glance-photos">${photos.map((p) => photoHtml(p)).join("")}</div>`) : ""}
      <div class="page-actions"><button id="gback" class="primary">Back</button></div>`, { solo: true, back: "gback" }));
    bind("gfull", () => answersScreen(() => glanceScreen(back))); bind("gback", back);
  }
  function answersScreen(back) {
    back = back || title;
    $("topbar").hidden = true;
    const preview = ANSWERS.approved ? "" : `<div class="epiphany"><b>Preview only</b>Not approved, so this page is hidden on the public build. Items marked draft are not final.</div>`;
    show(sheet("Duty log", "The five answers", `<h1 class="entry-title">The five answers</h1><p class="muted">The five application prompts, answered in writing. The scenes behind each answer are linked.</p>${preview}
      ${ANSWERS.items.map((it) => {
        const scenes = S.scenes.filter((s) => (s.answers || []).includes(it.n));
        return `<section class="entry"><h2 class="answer-title">${it.n}. ${esc(it.title)}</h2>${it.status === "draft" && !ANSWERS.approved ? `<p class="prompt-note">Draft</p>` : ""}
          <div class="prose">${it.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          ${scenes.length ? `<p class="muted small">In the game: ${scenes.map((s) => esc(s.title)).join(", ")}.</p><button class="goscene" data-scene="${scenes[0].id}">Read these scenes</button>` : ""}</section>`;
      }).join("")}
      <div class="page-actions"><button id="back" class="primary">Back</button></div>`, { solo: true, back: "back" }));
    main.querySelectorAll(".goscene").forEach((b) => b.addEventListener("click", () => linear(b.dataset.scene, () => answersScreen(back))));
    bind("back", back);
  }

  function settingsScreen(back) {
    const kept = readRun() || readProgress();
    show(sheet("Duty log", "Settings", `<h2 class="entry-title">Settings</h2>
      <div class="settings-row"><span>Larger text</span><button id="sSize" aria-label="Larger text: ${settings.size === "large" ? "On" : "Off"}">${settings.size === "large" ? "On" : "Off"}</button></div>
      <div class="settings-row"><span>Color theme</span><button id="sTheme" aria-label="Color theme: ${settings.theme === "light" ? "Light" : settings.theme === "dark" ? "Dark" : "Match device"}">${settings.theme === "light" ? "Light" : settings.theme === "dark" ? "Dark" : "Match device"}</button></div>
      <div class="settings-row"><span>Reduce motion</span><button id="sMotion" aria-label="Reduce motion: ${settings.motion === "reduce" ? "On" : "Off"}">${settings.motion === "reduce" ? "On" : "Off"}</button></div>
      <div class="settings-row"><span>Show which prompt each scene answers</span><button id="sTags" aria-label="Show which prompt each scene answers: ${S.promptTagsOff ? "Off" : "On"}">${S.promptTagsOff ? "Off" : "On"}</button></div>
      <div class="settings-row"><span>Saved run <span class="muted small">Your last choices stay on this device. Nothing is sent.</span></span><button id="sClear" aria-label="Saved run: ${kept ? "Clear" : "None"}"${kept ? "" : " disabled"}>${kept ? "Clear" : "None"}</button></div>
      <div class="page-actions"><button id="sBack" class="primary">Back</button></div>`, { solo: true }));
    bind("sSize", () => { settings.size = settings.size === "large" ? "normal" : "large"; saveSettings(); settingsScreen(back); });
    bind("sTheme", () => { settings.theme = settings.theme === "auto" ? "light" : settings.theme === "light" ? "dark" : "auto"; saveSettings(); settingsScreen(back); });
    bind("sMotion", () => { settings.motion = settings.motion === "reduce" ? "auto" : "reduce"; saveSettings(); settingsScreen(back); });
    bind("sTags", () => { settings.tagsOff = !settings.tagsOff; saveSettings(); settingsScreen(back); });
    bind("sClear", () => { clearRun(); clearProgress(); settingsScreen(back); });
    bind("sBack", back);
  }

  function credits() {
    show(sheet("Duty log", "Credits", `<h2 class="entry-title">Credits</h2><p>Story, choices and the real fall: Matt Hang.</p><p>Thanks to the RAs, CDs and residents who were around for all of it.</p>
      <p class="muted small">Type: Georgia and Helvetica, from the approved alternative fonts in the Florida Southern College brand guide. Colors from the same guide. Student project, not an official FSC site.</p>
      <p class="muted small">Build ${typeof GAME_VERSION !== "undefined" ? esc(GAME_VERSION.id) : "unknown"}</p>
      <div class="page-actions"><button class="primary" id="b">Back</button></div>`, { solo: true }));
    bind("b", title);
  }

  /* ---------- receipts: a page you flip to, not an overlay. The page you left is kept and put back as it was. ---------- */
  let stash = null;   // { nodes, cls, y, focus } while the receipts page is open
  function updateReceiptCount() { $("receiptCount").textContent = state ? state.receipts.length : 0; }
  function openReceipts() {
    if (stash) return closeReceipts();
    const list = state ? state.receipts : [];
    stash = park();
    const tmp = document.createElement("div");
    tmp.innerHTML = sheet("Receipts", list.length + " filed", `<h2 class="entry-title">Receipts</h2><p class="muted">The real numbers behind the story.</p>
      ${list.length ? receiptNotes(list) : `<p class="muted">Nothing filed yet. Receipts appear as you play.</p>`}
      ${entry("Display", `<div class="settings-row"><span>Larger text</span><button id="dSize"></button></div><div class="settings-row"><span>Reduce motion</span><button id="dMotion"></button></div>`)}
      <div class="page-actions"><button class="primary" id="rcBack">Back to the log</button></div>`, { solo: true });
    main.className = ""; main.replaceChildren(...tmp.childNodes); window.scrollTo(0, 0); main.focus({ preventScroll: true });
    syncDisplayButtons();
    bind("rcBack", closeReceipts);
    $("dSize").addEventListener("click", () => { settings.size = settings.size === "large" ? "normal" : "large"; saveSettings(); syncDisplayButtons(); });
    $("dMotion").addEventListener("click", () => { settings.motion = settings.motion === "reduce" ? "auto" : "reduce"; saveSettings(); syncDisplayButtons(); });
    const sr = $("sr"); if (sr) { sr.textContent = ""; setTimeout(() => { sr.textContent = "Receipts"; }, 50); }
  }
  function closeReceipts() {
    if (!stash) return;
    const st = stash; stash = null; putBack(st);
  }
  /* The page on screen, kept whole (buttons still work), and the way to put it back exactly as it was. */
  const park = () => ({ nodes: Array.from(main.childNodes), cls: main.className, y: window.scrollY, focus: document.activeElement });
  function putBack(st) {
    $("topbar").hidden = false;
    main.className = st.cls; main.replaceChildren(...st.nodes); window.scrollTo(0, st.y);
    if (st.focus && st.focus.focus && document.contains(st.focus)) { try { st.focus.focus({ preventScroll: true }); } catch (e) {} } else main.focus({ preventScroll: true });
  }
  function syncDisplayButtons() { const a = $("dSize"), b = $("dMotion"); if (a) { a.textContent = settings.size === "large" ? "On" : "Off"; a.setAttribute("aria-label", "Larger text: " + a.textContent); } if (b) { b.textContent = settings.motion === "reduce" ? "On" : "Off"; b.setAttribute("aria-label", "Reduce motion: " + b.textContent); } }
  $("btnReceipts").addEventListener("click", openReceipts);
  $("btnGlance").hidden = !answersAvailable();
  $("btnGlance").addEventListener("click", () => { closeReceipts(); const st = park(); glanceScreen(() => putBack(st)); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeReceipts(); });

  main.addEventListener("click", (e) => { const t = e.target.closest(".topback"); if (t) $(t.dataset.for).click(); });

  loadSettings();
  title();
})();
