/* Pure game logic. No DOM. Works in browser (window.Engine) and node (tests). */
(function (root) {
  const clamp = (n) => Math.max(0, Math.min(100, n));

  function newState(story, profile) {
    return {
      profile: profile || 0,   // 0 to 7: which sample resident (4, see scene.profiles) and which SGA scene (2, see scene.draw) this run meets
      idx: 0, hours: story.phases[story.scenes[0].phase].hours,
      stats: Object.assign({}, story.start),
      tags: { people: 0, task: 0, system: 0 },
      epiphanies: [], receipts: [], done: {}, flags: {}, budgetNote: "", flagOrigin: {}, echoes: [], perks: {}, given: 0, borrowed: 0, kept: {},   // Hours: spent on choices, spent beyond what was there, and left over at the end of each part
      // perks: earned with an epiphany, used once by the next choice that fits
    };
  }

  const KEPT_CAPACITY = 2;   // an Hour kept for yourself gives this much Capacity back
  /* The end of a part: Hours not spent are time for yourself. Runs before the next part's Hours are set. */
  function closePart(state, phase) {
    const n = state.hours; state.kept[phase] = n; state.hours = 0;
    if (n > 0) state.stats.capacity = clamp(state.stats.capacity + n * KEPT_CAPACITY);
  }
  const keptTotal = (state) => Object.keys(state.kept).reduce((a, k) => a + state.kept[k], 0);

  function currentScene(state, story) { return story.scenes[state.idx] || null; }

  function statLabel(story, k) { return story.statNames[k]; }

  /* Phase budget: Capacity carries into the next phase's Hours. */
  function phaseBudget(state, story, phase) {
    const base = story.phases[phase].hours, c = state.stats.capacity;
    const mod = c >= 70 ? 1 : c <= 35 ? -2 : c <= 50 ? -1 : 0;
    const note = mod > 0 ? "Rested: +1 Hour" : mod < 0 ? "Running low on Capacity: " + mod + " Hour" + (mod < -1 ? "s" : "") : "";
    return { hours: Math.max(4, base + mod), note };
  }

  /* What an option really costs right now, and whether it is available. Used by the UI and by applyOption. */
  function optionInfo(state, scene, opt) {
    let hours = opt.hours || 0; const why = [], cf = [], meta = [];
    const add = (note, m, c) => { why.push(note); meta.push(m || { kind: "status" }); cf.push(c || ""); };
    const eff0 = statusEffects(state).map((x) => x.name);
    if (hours > 0 && opt.tag === "system") {
      if (state.stats.trust >= 70) { hours = Math.max(1, hours - 1); add("Your team is behind you: 1 Hour less"); }
      else if (eff0.includes("Strained Team")) { hours += 1; add("Strained Team: system work takes 1 Hour more"); }
    }
    if (hours > 0 && opt.tag === "people" && eff0.includes("Out of Touch")) { hours += 1; add("Out of Touch: reconnecting takes 1 Hour more"); }
    const fx = Object.assign({}, opt.fx || {});
    (opt.if || []).forEach((m) => {
      if (!state.flags[m.flag]) return;
      if (m.hours) hours += m.hours;
      Object.keys(m.fx || {}).forEach((k) => { fx[k] = (fx[k] || 0) + m.fx[k]; });
      if (m.note) add(m.note, { kind: "flag", flag: m.flag }, m.cf);
    });
    if (scene.kind === "choice") Object.keys(state.perks || {}).forEach((id) => {
      const p = state.perks[id]; if (p.tag && p.tag !== opt.tag) return;
      Object.keys(p.fx).forEach((k) => { fx[k] = (fx[k] || 0) + p.fx[k]; });
      add(p.note, { kind: "flag", flag: "perk:" + id, perk: id }, p.cf);
    });
    const who = profileOf(state, scene);
    if (who && who.fit === opt.id) { fx.community = (fx.community || 0) + 2; add("It fits what they told you: Community Health +2", { kind: "fit" }); }
    const eff = statusEffects(state).map((x) => x.name);
    const half = (v) => (v > 0 ? Math.ceil(v / 2) : v);
    if (eff.includes("Overcommitment")) { ["trust", "community"].forEach((k) => { if (fx[k] > 0) fx[k] = half(fx[k]); }); add("Running on empty: your gains are halved"); }
    else if (eff.includes("Absentee RA") && fx.trust > 0) { fx.trust = half(fx.trust); add("People haven't seen you: trust gains are halved"); }
    if (eff.includes("Relaxed") && opt.tag === "people") { fx.community = (fx.community || 0) + 2; add("Steady and present: +2 Community"); }
    let locked = false, reason = "";
    const need = opt.needs && opt.needs.capacity;
    if (need && state.stats.capacity < need) { locked = true; reason = "Needs Capacity " + need + ". You are at " + state.stats.capacity + "."; }
    const nf = opt.needs && opt.needs.flag;
    if (nf && !state.flags[nf]) { locked = true; reason = "Needs: " + (opt.needs.flagLabel || nf) + "."; }
    return { hours, fx, why, cf, meta, locked, reason };
  }

  /* Apply one option. Returns {notes:[...], because:[...]} describing visible effects. */
  function applyOption(state, story, scene, opt) {
    const notes = [];
    const info = optionInfo(state, scene, opt);
    const cost = info.hours;
    if (cost > 0) {
      state.given += cost;
      if (state.hours < cost) {
        const deficit = cost - state.hours, hit = Math.min(12, Math.max(3, 3 * deficit));   // the more you overspend, the more it costs
        state.stats.capacity = clamp(state.stats.capacity - hit);
        state.borrowed += deficit;
        notes.push("Borrowed " + deficit + (deficit > 1 ? " Hours" : " Hour") + " from yourself: Capacity -" + hit);
        state.hours = 0;
      } else {
        state.hours -= cost;
        notes.push("Hours -" + cost);
      }
    }
    Object.keys(info.fx).forEach((k) => {
      if (!info.fx[k]) return;   // an earlier choice can cancel a cost out
      state.stats[k] = clamp(state.stats[k] + info.fx[k]);
      notes.push(statLabel(story, k) + " " + (info.fx[k] > 0 ? "+" : "") + info.fx[k]);
    });
    info.why.forEach((n, i) => {
      const m = info.meta[i] || { kind: "status" };
      if (m.kind === "fit") return;   // about this scene only, not an earlier choice
      state.echoes.push(m.kind === "flag" ? { kind: "flag", flag: m.flag, scene: scene.id, opt: opt.id, note: n, cf: info.cf[i] } : { kind: "status", scene: scene.id, opt: opt.id, note: n });
    });
    info.meta.forEach((m) => { if (m.perk) delete state.perks[m.perk]; });
    if (opt.sets) { state.flags[opt.sets] = true; state.flagOrigin[opt.sets] = { scene: scene.id, opt: opt.id }; }
    if (opt.trait) {
      state.stats[opt.trait.stat] = clamp(state.stats[opt.trait.stat] + opt.trait.amt);
      notes.push(opt.trait.note + " trait: " + statLabel(story, opt.trait.stat) + " +" + opt.trait.amt);
    }
    if (opt.tag) state.tags[opt.tag] += 1;
    if (earns(state, scene, opt) && !state.epiphanies.some((e) => e.name === scene.epiphany.name)) {
      state.epiphanies.push(scene.epiphany);
      if (scene.perk) { state.perks[scene.id] = scene.perk; state.flagOrigin["perk:" + scene.id] = { scene: scene.id, opt: opt.id }; }
    }
    (scene.receipts || []).forEach((r) => { if (!state.receipts.some((x) => x.label === r.label)) state.receipts.push(r); });
    state.done[scene.id] = opt.id;
    return { notes, because: info.why, cf: info.cf };
  }

  function profileOf(state, scene) { return state && scene.profiles ? scene.profiles[state.profile % scene.profiles.length] : null; }

  /* What Matt did. In a scene with sample residents, that is whichever option fits the one this run drew. */
  function canonOption(scene, state) { const who = profileOf(state, scene); if (who) return scene.options.find((o) => o.id === who.fit); return scene.options.find((o) => o.canon) || scene.options[0]; }

  /* An epiphany belongs to the choice it describes, so the other options do not give it. */
  function earns(state, scene, opt) { return !!scene.epiphany && canonOption(scene, state) === opt; }

  function statusEffects(state) {
    const s = state.stats, out = [];
    if (s.capacity <= 35) out.push({ name: "Overcommitment", kind: "debuff", text: "Capacity is low: your Trust and Community gains are halved." });
    if (s.trust <= 35) out.push({ name: "Strained Team", kind: "debuff", text: "Staff Trust is low: system work takes 1 Hour more." });
    if (s.community <= 35) out.push({ name: "Out of Touch", kind: "debuff", text: "Community Health is low: people choices take 1 Hour more." });
    if (s.community <= 35 && s.trust <= 40) out.push({ name: "Absentee RA", kind: "debuff", text: "Community and trust are slipping: Trust gains are halved." });
    if (s.capacity >= 75 && s.community >= 60) out.push({ name: "Relaxed", kind: "buff", text: "Steady and present." });
    return out;
  }

  /* One condition language for scenes, options and text lines.
     {stat, min, max}  a stat range      {flag}  a flag is set      {notFlag}  a flag is not set      [..]  all of them */
  function cond(state, c) {
    if (!c) return true;
    if (Array.isArray(c)) return c.every((x) => cond(state, x));
    if (c.stat) { const v = state.stats[c.stat]; if (c.max != null && v > c.max) return false; if (c.min != null && v < c.min) return false; }
    if (c.flag && !state.flags[c.flag]) return false;
    if (c.notFlag && state.flags[c.notFlag]) return false;
    return true;
  }

  /* A scene with showIf only appears when the run calls for it (example: the burnout midterm, or a destress night when Capacity is low). */
  function drawn(state, scene) { return scene.draw == null || scene.draw === Math.floor(state.profile / 4) % 2; }   // which SGA scene this run meets
  function isActive(state, scene) { return drawn(state, scene) && cond(state, scene.showIf); }

  /* Fewest and most scenes a run can have. */
  function runLength(story) { const all = story.scenes.filter((s) => s.draw !== 1); return { min: all.filter((s) => !s.showIf).length, max: all.length }; }

  /* Scene text: plain strings always show; {t, when} lines show only when the condition holds. With no state (read-through), only plain strings. */
  function sceneText(state, scene) {
    const who = profileOf(state, scene);
    return scene.text.filter((x) => typeof x === "string" || (x.profile ? who : state && cond(state, x.when))).map((x) => (typeof x === "string" ? x : x.profile ? who.t : x.t));
  }

  /* Where the player is in the current part. total is exact only when no conditional scene is still ahead; otherwise min and max bound it. */
  function phaseProgress(state, story) {
    const sc = story.scenes[state.idx]; if (!sc) return null;
    const inPhase = story.scenes.filter((x) => x.phase === sc.phase && drawn(state, x));
    const done = inPhase.filter((x) => state.done[x.id] !== undefined).length;
    const ahead = story.scenes.slice(state.idx + 1).filter((x) => x.phase === sc.phase && drawn(state, x));
    const fixed = ahead.filter((x) => !x.showIf).length, maybe = ahead.length - fixed;
    return { pos: done + 1, min: done + 1 + fixed, max: done + 1 + fixed + maybe };
  }

  /* The scenes Matt's canon run meets, in order. Used by the read-through so it matches "What did Matt do". */
  function canonScenes(story) {
    const st = newState(story), ids = [];
    while (st.idx < story.scenes.length) { const sc = currentScene(st, story); ids.push(sc.id); applyOption(st, story, sc, canonOption(sc, st)); advance(st, story); }
    return ids;
  }

  function advance(state, story) {
    const prev = story.scenes[state.idx];
    state.idx += 1;
    while (story.scenes[state.idx] && !isActive(state, story.scenes[state.idx])) state.idx += 1;
    const next = story.scenes[state.idx];
    let phaseChanged = false;
    if (!next || next.phase !== prev.phase) closePart(state, prev.phase);
    if (next && next.phase !== prev.phase) {
      const b = phaseBudget(state, story, next.phase); state.hours = b.hours; state.budgetNote = b.note;
      if (b.note) state.echoes.push({ kind: "carry", scene: prev.id, phase: next.phase, note: b.note });
      phaseChanged = true;
    }
    return { phaseChanged, finished: !next };
  }

  /* "What did Matt do": resolve every remaining scene in the current phase with the canon choice. */
  function skipPhase(state, story) {
    const phase = story.scenes[state.idx].phase;
    const summaries = [];
    while (state.idx < story.scenes.length && story.scenes[state.idx].phase === phase) {
      const sc = story.scenes[state.idx];
      if (!isActive(state, sc)) { state.idx += 1; continue; }
      const opt = canonOption(sc, state);
      const res = applyOption(state, story, sc, opt);
      summaries.push({ scene: sc, opt, notes: res.notes });
      state.idx += 1;
    }
    closePart(state, phase);   // Hours left at the end of the part are kept, the same as when the part is played
    if (state.idx < story.scenes.length) { const b = phaseBudget(state, story, story.scenes[state.idx].phase); state.hours = b.hours; state.budgetNote = b.note; if (b.note) state.echoes.push({ kind: "carry", scene: story.scenes[state.idx - 1].id, phase: story.scenes[state.idx].phase, note: b.note }); }
    return summaries;
  }

  /* Call when a scene is shown: a text variant that fires because of an earlier flag is an echo too. */
  function markSeen(state, scene) {
    (scene.text || []).forEach((x) => {
      if (typeof x === "string" || !x.when || !x.when.flag || !cond(state, x.when)) return;
      if (state.echoes.some((q) => q.kind === "flag" && q.scene === scene.id && q.flag === x.when.flag && q.opt === null)) return;
      state.echoes.push({ kind: "flag", flag: x.when.flag, scene: scene.id, opt: null, note: x.t, cf: "" });
    });
  }

  /* Reverberations: the earlier choices that came back, grouped by cause, in the order a player meets the effects. Mechanical only: it reports what the game did. */
  function reverberations(state, story) {
    const sc = (id) => story.scenes.find((s) => s.id === id), ix = (id) => story.scenes.findIndex((s) => s.id === id);
    const label = (s, oid) => { const o = s && s.options.find((x) => x.id === oid); return o ? o.label : ""; };
    const groups = [], find = (k) => groups.find((g) => g.key === k) || (groups.push({ key: k, from: null, effects: [], at: 1e9 }), groups[groups.length - 1]);
    state.echoes.forEach((q) => {
      const s = sc(q.scene), at = ix(q.scene);
      if (q.kind === "flag") {
        const g = find("flag:" + q.flag), o = state.flagOrigin[q.flag] && sc(state.flagOrigin[q.flag].scene);
        if (o) g.from = { title: o.title, date: o.date, text: label(o, state.flagOrigin[q.flag].opt) };
        g.effects.push({ title: s.title, date: s.date, note: q.note }); g.at = Math.min(g.at, at);
      } else if (q.kind === "carry") {
        const g = find("carry:" + q.phase); g.from = { title: "Part " + q.phase, date: "", text: "Your Capacity at the end of the part" };
        g.effects.push({ title: "Part " + (q.phase + 1) + " begins", date: "", note: q.note }); g.at = Math.min(g.at, at + 0.5);
      } else {
        const g = find("status"); g.from = { title: "How you were running", date: "", text: "Your stats, going into each choice" };
        if (!g.effects.some((x) => x.title === s.title && x.note === q.note)) g.effects.push({ title: s.title, date: s.date, note: q.note }); g.at = Math.min(g.at, at);
      }
    });
    return groups.sort((a, b) => a.at - b.at);
  }

  function leaning(state) {
    const t = state.tags;
    const total = t.people + t.task + t.system || 1;
    if (t.people / total >= 0.5) return "people";
    if (t.system / total >= 0.4) return "systems";
    if (t.task / total >= 0.5) return "tasks";
    return "balanced";
  }

  root.Engine = { keptTotal, KEPT_CAPACITY, earns, runLength, profileOf, markSeen, reverberations, cond, sceneText, phaseProgress, canonScenes, isActive, optionInfo, phaseBudget, newState, currentScene, applyOption, canonOption, statusEffects, advance, skipPhase, leaning, clamp };
  if (typeof module !== "undefined") module.exports = root.Engine;
})(typeof window !== "undefined" ? window : globalThis);
