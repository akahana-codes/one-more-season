/* Pure game logic. No DOM. Works in browser (window.Engine) and node (tests). */
(function (root) {
  const clamp = (n) => Math.max(0, Math.min(100, n));

  function newState(story) {
    return {
      idx: 0, hours: story.phases[story.scenes[0].phase].hours,
      stats: Object.assign({}, story.start),
      tags: { people: 0, task: 0, system: 0 },
      epiphanies: [], receipts: [], done: {}
    };
  }

  function currentScene(state, story) { return story.scenes[state.idx] || null; }

  function statLabel(story, k) { return story.statNames[k]; }

  /* Apply one option. Returns {notes:[...]} describing visible effects. */
  function applyOption(state, story, scene, opt) {
    const notes = [];
    const cost = opt.hours || 0;
    if (cost > 0) {
      if (state.hours < cost) {
        state.stats.capacity = clamp(state.stats.capacity - 6);
        notes.push("Out of Hours: Capacity -6");
        state.hours = 0;
      } else {
        state.hours -= cost;
        notes.push("Hours -" + cost);
      }
    }
    Object.keys(opt.fx || {}).forEach((k) => {
      state.stats[k] = clamp(state.stats[k] + opt.fx[k]);
      notes.push(statLabel(story, k) + " " + (opt.fx[k] > 0 ? "+" : "") + opt.fx[k]);
    });
    if (opt.trait) {
      state.stats[opt.trait.stat] = clamp(state.stats[opt.trait.stat] + opt.trait.amt);
      notes.push(opt.trait.note + " trait: " + statLabel(story, opt.trait.stat) + " +" + opt.trait.amt);
    }
    if (opt.tag) state.tags[opt.tag] += 1;
    if (scene.epiphany && !state.epiphanies.some((e) => e.name === scene.epiphany.name)) state.epiphanies.push(scene.epiphany);
    (scene.receipts || []).forEach((r) => { if (!state.receipts.some((x) => x.label === r.label)) state.receipts.push(r); });
    state.done[scene.id] = opt.id;
    return { notes };
  }

  function canonOption(scene) { return scene.options.find((o) => o.canon) || scene.options[0]; }

  function statusEffects(state) {
    const s = state.stats, out = [];
    if (s.capacity <= 35) out.push({ name: "Overcommitment", kind: "debuff", text: "Capacity is low." });
    if (s.community <= 35 && s.trust <= 40) out.push({ name: "Absentee RA", kind: "debuff", text: "Community and trust are slipping." });
    if (s.capacity >= 75 && s.community >= 60) out.push({ name: "Relaxed", kind: "buff", text: "Steady and present." });
    return out;
  }

  function advance(state, story) {
    const prev = story.scenes[state.idx];
    state.idx += 1;
    const next = story.scenes[state.idx];
    let phaseChanged = false;
    if (next && next.phase !== prev.phase) {
      state.hours = story.phases[next.phase].hours;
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
      const opt = canonOption(sc);
      const res = applyOption(state, story, sc, opt);
      summaries.push({ scene: sc, opt, notes: res.notes });
      state.idx += 1;
    }
    if (state.idx < story.scenes.length) state.hours = story.phases[story.scenes[state.idx].phase].hours;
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

  root.Engine = { newState, currentScene, applyOption, canonOption, statusEffects, advance, skipPhase, leaning, clamp };
  if (typeof module !== "undefined") module.exports = root.Engine;
})(typeof window !== "undefined" ? window : globalThis);
