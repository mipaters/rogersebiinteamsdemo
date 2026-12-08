/* Per-persona customisation + demo settings, persisted in localStorage. */
window.EBI = window.EBI || {};
EBI.Store = (() => {
  const KEY = "rogers-ebi-demo-v1";
  const DEFAULT_SECTIONS = ["bigstory", "big3", "takeaways", "kpis", "news", "decisions", "calendar", "tracking"];
  const SECTION_LABELS = { bigstory: "The Big Story", big3: "The Big 3", takeaways: "Quick takeaways (TL;DR)", kpis: "KPI watchlist",
    news: "Outside-in: market & news", decisions: "Decisions to consider", calendar: "Today's meetings: prep notes", tracking: "Tracking & pinned" };
  const TOPICS = ["Regulatory", "Competitor", "Competitor / M&A", "Sports & Media", "Macro", "Spectrum", "Vendor", "Platform", "Digital / Payments",
    "Threat advisory", "Third-party risk", "Labour market", "Talent competition", "Weather / Ops risk"];
  let state = load();
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { prefs: {}, settings: {} }; } catch { return { prefs: {}, settings: {} }; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
  function defaults(pid) {
    const b = EBI.BRIEFS[pid];
    return { sections: DEFAULT_SECTIONS.slice(), hidden: [], detail: "standard", kpis: b.kpis.map(k => k.id),
      topics: TOPICS.slice(), delivery: { time: "07:00", channel: "Teams" }, pinned: [], tracked: [], feedback: {} };
  }
  function prefs(pid) { if (!state.prefs[pid]) state.prefs[pid] = defaults(pid); return state.prefs[pid]; }
  function update(pid, fn) { fn(prefs(pid)); save(); }
  function reset(pid) { state.prefs[pid] = defaults(pid); save(); }
  function settings() { return state.settings; }
  function setSettings(s) { state.settings = { ...state.settings, ...s }; save(); }
  return { prefs, update, reset, settings, setSettings, SECTION_LABELS, TOPICS };
})();
