/* Pure game logic. No DOM. Works in browser (window.Engine) and node (tests). */
(function (root) {
  const clamp = (n) => Math.max(0, Math.min(100, n));

  function newState(story) {
    return {
      idx: 0, hours: story.phases[story.scenes[0].phase].hours,
      stats: Object.assign({}, story.start),
      tags: { people: 0, task: 0, system: 0 },
      epiphanies: [], receipts: [], done: {}, flags: {}, budgetNote: ""
    };
  }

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
    let hours = opt.hours || 0; const why = [];
    const eff0 = statusEffects(state).map((x) => x.name);
    if (hours > 0 && opt.tag === "system") {
      if (state.stats.trust >= 70) { hours = Math.max(1, hours - 1); why.push("Your team is behind you: 1 Hour less"); }
      else if (eff0.includes("Strained Team")) { hours += 1; why.push("Strained Team: system work takes 1 Hour more"); }
    }
    if (hours > 0 && opt.tag === "people" && eff0.includes("Out of Touch")) { hours += 1; why.push("Out of Touch: reconnecting takes 1 Hour more"); }
    const fx = Object.assign({}, opt.fx || {});
    (opt.if || []).forEach((m) => {
      if (!state.flags[m.flag]) return;
      if (m.hours) hours += m.hours;
      Object.keys(m.fx || {}).forEach((k) => { fx[k] = (fx[k] || 0) + m.fx[k]; });
      if (m.note) why.push(m.note);
    });
    const eff = statusEffects(state).map((x) => x.name);
    const half = (v) => (v > 0 ? Math.ceil(v / 2) : v);
    if (eff.includes("Overcommitment")) { ["trust", "community"].forEach((k) => { if (fx[k] > 0) fx[k] = half(fx[k]); }); why.push("Running on empty: your gains are halved"); }
    else if (eff.includes("Absentee RA") && fx.trust > 0) { fx.trust = half(fx.trust); why.push("People haven't seen you: trust gains are halved"); }
    if (eff.includes("Relaxed") && opt.tag === "people") { fx.community = (fx.community || 0) + 2; why.push("Steady and present: +2 Community"); }
    let locked = false, reason = "";
    const need = opt.needs && opt.needs.capacity;
    if (need && state.stats.capacity < need) { locked = true; reason = "Needs Capacity " + need + ". You are at " + state.stats.capacity + "."; }
    return { hours, fx, why, locked, reason };
  }

  /* Apply one option. Returns {notes:[...], because:[...]} describing visible effects. */
  function applyOption(state, story, scene, opt) {
    const notes = [];
    const info = optionInfo(state, scene, opt);
    const cost = info.hours;
    if (cost > 0) {
      if (state.hours < cost) {
        const deficit = cost - state.hours, hit = Math.min(12, Math.max(3, 3 * deficit));   // the more you overspend, the more it costs
        state.stats.capacity = clamp(state.stats.capacity - hit);
        notes.push("Out of Hours by " + deficit + ": Capacity -" + hit);
        state.hours = 0;
      } else {
        state.hours -= cost;
        notes.push("Hours -" + cost);
      }
    }
    Object.keys(info.fx).forEach((k) => {
      state.stats[k] = clamp(state.stats[k] + info.fx[k]);
      notes.push(statLabel(story, k) + " " + (info.fx[k] > 0 ? "+" : "") + info.fx[k]);
    });
    if (opt.sets) state.flags[opt.sets] = true;
    if (opt.trait) {
      state.stats[opt.trait.stat] = clamp(state.stats[opt.trait.stat] + opt.trait.amt);
      notes.push(opt.trait.note + " trait: " + statLabel(story, opt.trait.stat) + " +" + opt.trait.amt);
    }
    if (opt.tag) state.tags[opt.tag] += 1;
    if (scene.epiphany && !state.epiphanies.some((e) => e.name === scene.epiphany.name)) state.epiphanies.push(scene.epiphany);
    (scene.receipts || []).forEach((r) => { if (!state.receipts.some((x) => x.label === r.label)) state.receipts.push(r); });
    state.done[scene.id] = opt.id;
    return { notes, because: info.why };
  }

  function canonOption(scene) { return scene.options.find((o) => o.canon) || scene.options[0]; }

  function statusEffects(state) {
    const s = state.stats, out = [];
    if (s.capacity <= 35) out.push({ name: "Overcommitment", kind: "debuff", text: "Capacity is low: your Trust and Community gains are halved." });
    if (s.trust <= 35) out.push({ name: "Strained Team", kind: "debuff", text: "Staff Trust is low: system work takes 1 Hour more." });
    if (s.community <= 35) out.push({ name: "Out of Touch", kind: "debuff", text: "Community Health is low: people choices take 1 Hour more." });
    if (s.community <= 35 && s.trust <= 40) out.push({ name: "Absentee RA", kind: "debuff", text: "Community and trust are slipping: Trust gains are halved." });
    if (s.capacity >= 75 && s.community >= 60) out.push({ name: "Relaxed", kind: "buff", text: "Steady and present." });
    return out;
  }

  /* A scene with showIf only appears when the player's stats call for it (example: the burnout midterm). */
  function isActive(state, scene) {
    const c = scene.showIf;
    if (!c) return true;
    const v = state.stats[c.stat];
    return c.max != null ? v <= c.max : v >= c.min;
  }

  function advance(state, story) {
    const prev = story.scenes[state.idx];
    state.idx += 1;
    while (story.scenes[state.idx] && !isActive(state, story.scenes[state.idx])) state.idx += 1;
    const next = story.scenes[state.idx];
    let phaseChanged = false;
    if (next && next.phase !== prev.phase) {
      const b = phaseBudget(state, story, next.phase); state.hours = b.hours; state.budgetNote = b.note;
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
      const opt = canonOption(sc);
      const res = applyOption(state, story, sc, opt);
      summaries.push({ scene: sc, opt, notes: res.notes });
      state.idx += 1;
    }
    if (state.idx < story.scenes.length) { const b = phaseBudget(state, story, story.scenes[state.idx].phase); state.hours = b.hours; state.budgetNote = b.note; }
    return summaries;
  }

  function leaning(state) {
    const t = state.tags;
    const total = t.people + t.task + t.system || 1;
    if (t.people / total >= 0.5) return "people";
    if (t.system / total >= 0.4) return "systems";
    if (t.task / total >= 0.5) return "tasks";
    return "balanced";
  }

  root.Engine = { isActive, optionInfo, phaseBudget, newState, currentScene, applyOption, canonOption, statusEffects, advance, skipPhase, leaning, clamp };
  if (typeof module !== "undefined") module.exports = root.Engine;
})(typeof window !== "undefined" ? window : globalThis);
