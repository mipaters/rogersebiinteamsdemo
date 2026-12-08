/* =====================================================================
   CHAT ENGINE
   - Offline mode (default): grounded, rule-based answers built ONLY from
     the persona's brief data or the agent's sample Q&A. Safe for demos.
   - Live mode (optional): Azure OpenAI chat completions, grounded with the
     same brief JSON as system context. Configure in ⚙ Settings.
     NOTE: entering a key in the browser is for demos only. For anything
     beyond a demo, call a server-side proxy (see docs/COPILOT_PROMPTS.md).
   ===================================================================== */
window.EBI = window.EBI || {};
EBI.Chat = (() => {
  const STOP = new Set("the a an of to in on for is are was what which how why do does did we our my me i you it this that and or with be by at from show tell about can".split(" "));
  const tokens = s => (s || "").toLowerCase().replace(/[^a-z0-9%\s]/g, " ").split(/\s+/).filter(t => t.length > 2 && !STOP.has(t));
  const score = (q, text) => { const a = tokens(q), b = new Set(tokens(text)); return a.reduce((n, t) => n + (b.has(t) ? 1 : [...b].some(x => x.startsWith(t.slice(0, 5))) ? 0.5 : 0), 0); };

  function localPersona(pid, q) {
    const b = EBI.BRIEFS[pid], p = EBI.PERSONAS.find(x => x.id === pid), lq = q.toLowerCase();
    if (/summar|tl;?dr|3 bullets|three bullets|recap/.test(lq))
      return { text: `Here's today in three lines:\n• ${b.takeaways.slice(0, 3).join("\n• ")}`, sources: ["Today's approved brief"] };
    if (/news|market|competitor|crtc|regulat|outside|press|public/.test(lq) && !/churn|attrition|cut|fraud/.test(lq))
      return { text: "From the outside-in scan, filtered to your priorities:\n" + b.news.map(n => `• ${n.headline} (${n.source}, ${n.date}${n.verified ? "" : ", sample"}): ${n.why}`).join("\n"),
        sources: b.news.map(n => n.source) };
    if (/decision|decide|action|approve/.test(lq))
      return { text: "Decisions worth considering today:\n" + b.decisions.map(d => `• ${d.text} (${d.owner}, ${d.due})`).join("\n") + "\n\nI can send any of these to the owner for you, with the evidence attached.", sources: ["Approved playbooks"] };
    if (/meeting|calendar|prep|agenda/.test(lq))
      return { text: "Prep for today's meetings:\n" + b.calendar.map(c => `• ${c.time} ${c.title}: ${c.prep}`).join("\n"), sources: ["Outlook calendar (Microsoft Graph)"] };
    // Best story match
    let best = null, bs = 0;
    b.stories.forEach(s => { const sc = score(q, [s.title, s.summary, s.nextQuestion, s.whatChanged, s.drivers.map(d => d.text).join(" ")].join(" ")); if (sc > bs) { bs = sc; best = s; } });
    // Best KPI match
    let kbest = null, ks = 0;
    b.kpis.forEach(k => { const sc = score(q, k.name) * 1.3; if (sc > ks) { ks = sc; kbest = k; } });
    const whyQ = /why|driv|cause|behind|explain/.test(lq);
    if (kbest && ks >= 1 && (ks > bs || (!whyQ && ks === bs)) && !(whyQ && bs >= 1))
      return { text: `${kbest.name}: ${kbest.value} (${kbest.delta}). Status: ${({ on: "on track", watch: "watch", off: "off track" })[kbest.status]}.\n\nTrend over the last 7 periods: ${kbest.spark.join(" → ")}.`, sources: ["Certified KPI snapshot · " + EBI.DATA_AS_OF] };
    if (best && bs >= 1)
      return { text: `${best.whatChanged}\n\nWhat's behind it:\n${best.drivers.map(d => `• ${d.text} (evidence: ${d.evidence})`).join("\n")}\n\nNot yet known: ${best.unknowns}\n\nConfidence: ${best.confidence}. I can flag this to ${best.owner} for a deeper cut.`,
        sources: best.sources, followups: [best.nextQuestion] };
    return { text: `I can answer questions about your brief: the stories, your KPIs, today's outside-in news, decisions and meeting prep. Questions outside certified data go to an analyst rather than me guessing.\n\nTry: "${b.questions[0]}"`, sources: [], followups: b.questions.slice(0, 3) };
  }

  function localAgent(agentId, q) {
    const a = EBI.ARCH.agents.find(x => x.id === agentId);
    let best = null, bs = 0;
    a.samples.forEach(s => { const sc = score(q, s.q + " " + s.a); if (sc > bs) { bs = sc; best = s; } });
    if (best && bs >= 1) return { text: best.a, sources: [`${a.name} · design notes`] };
    if (/built|how.*work|stack|tech|model/.test(q.toLowerCase()))
      return { text: `I'm built with: ${a.built.join("; ")}. Model: ${a.model}.`, sources: [`${a.name} · design notes`] };
    if (/connect|system|data|source/.test(q.toLowerCase())) {
      const all = EBI.ARCH.rogersSystems.concat(EBI.ARCH.publicSources);
      return { text: `I connect to: ${a.connects.map(id => (all.find(s => s.id === id) || {}).name).join(", ")}.`, sources: [] };
    }
    if (/guardrail|safe|trust|risk/.test(q.toLowerCase())) return { text: "My guardrails: " + a.guardrails.join("; ") + ".", sources: [] };
    return { text: `${a.purpose}\n\nAsk me how I'm built, what I connect to, or my guardrails.`, sources: [], followups: a.samples.map(s => s.q) };
  }

  async function live(sys, history, q) {
    const s = EBI.Store.settings();
    const url = `${s.endpoint.replace(/\/$/, "")}/openai/deployments/${s.deployment}/chat/completions?api-version=${s.apiVersion || "2024-10-21"}`;
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "api-key": s.apiKey },
      body: JSON.stringify({ messages: [{ role: "system", content: sys }, ...history.slice(-8), { role: "user", content: q }], temperature: 0.2, max_tokens: 500 }) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const j = await res.json(); return { text: j.choices[0].message.content, sources: ["Live model · grounded on today's brief"] };
  }

  async function ask({ personaId, agentId, question, history = [] }) {
    const s = EBI.Store.settings();
    const useLive = s.liveMode && s.endpoint && s.apiKey && s.deployment;
    if (useLive) {
      try {
        const p = EBI.PERSONAS.find(x => x.id === personaId);
        const sys = agentId
          ? `You are the "${EBI.ARCH.agents.find(a => a.id === agentId).name}" agent in the Rogers EBI Executive Daily Brief solution. Explain your design to a Rogers executive in plain business language. Design: ${JSON.stringify(EBI.ARCH.agents.find(a => a.id === agentId))}`
          : `You are EBI, the executive daily-brief assistant for ${p.title} at Rogers Communications. Answer ONLY from this approved brief JSON. Never invent numbers. If the brief can't answer, say so and offer to route to an analyst. Keep answers under 120 words. Internal data is synthetic demo data. Brief: ${JSON.stringify(EBI.BRIEFS[personaId])}`;
        return await live(sys, history, question);
      } catch (e) { const r = agentId ? localAgent(agentId, question) : localPersona(personaId, question); r.note = "Live model unavailable; answered offline."; return r; }
    }
    return agentId ? localAgent(agentId, question) : localPersona(personaId, question);
  }
  return { ask };
})();
