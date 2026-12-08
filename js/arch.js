/* =====================================================================
   ARCHITECTURE VIEW — layered diagram, agent detail, chat with agent,
   system highlighting and an animated "daily run".
   ===================================================================== */
window.EBI = window.EBI || {};
EBI.Arch = (() => {
  const e = s => EBI.esc(s);
  let sel = "orchestrator", thread = {}, playing = false;

  function render() {
    const A = EBI.ARCH, root = document.getElementById("view-arch");
    const specialists = A.agents.filter(a => a.layer === "specialist");
    const orch = A.agents.find(a => a.layer === "orchestration"), gov = A.agents.find(a => a.layer === "trust");
    root.innerHTML = `<div class="arch">
      <div class="arch-main">
        <div class="arch-head"><div><h1>How the EBI Daily Brief is built</h1>
          <p class="muted">One experience for executives, a set of specialist agents behind it, and Rogers' existing data platform underneath. Click any agent to see how it's built, what it connects to, and to chat with it.</p></div>
          <button class="primary" id="playRun">▶ Play the daily run</button></div>
        <div class="layer"><div class="layer-l">Experience</div><div class="layer-b exp">${A.experience.map(x => `<div class="exp-chip"><b>${e(x.name)}</b><small>${e(x.note)}</small></div>`).join("")}</div></div>
        <div class="layer"><div class="layer-l">Orchestration</div><div class="layer-b">${agentCard(orch, true)}</div></div>
        <div class="layer"><div class="layer-l">Specialist agents</div><div class="layer-b agents">${specialists.map(a => agentCard(a)).join("")}</div></div>
        <div class="layer"><div class="layer-l">Trust</div><div class="layer-b">${agentCard(gov, true)}</div></div>
        <div class="layer"><div class="layer-l">Data & sources</div><div class="layer-b sources">
          <div class="src-col"><h4>Rogers systems <span class="pill warn">Illustrative · validate in Phase 0</span></h4><div class="src-chips">${A.rogersSystems.map(s => srcChip(s, "int")).join("")}</div></div>
          <div class="src-col"><h4>Public & third-party</h4><div class="src-chips">${A.publicSources.map(s => srcChip(s, "ext")).join("")}</div></div>
        </div></div>
        <div class="flow"><h3>The daily run (every morning before 7:00 AM)</h3><ol>${A.flow.map(f => `<li data-step="${f.step}" data-agent="${f.agent}"><span class="fn">${f.step}</span><div><b>${e(f.title)}</b><small>${e(f.text)}</small></div></li>`).join("")}</ol>
          <p class="muted small">Pattern carried over from the Comcast EBI Morning Brief: numbers come from trusted data, pulled once a day and frozen. Code decides what's new and checks every number. AI explains, and a person approves before anything is sent.</p></div>
        <div class="stack">Built on: <span>Microsoft Teams</span><span>Copilot Studio</span><span>Azure AI Foundry</span><span>Microsoft Fabric</span><span>Azure Databricks</span><span>Power Automate</span><span>Entra ID</span><span>Purview</span><span>Azure Monitor</span></div>
      </div>
      <aside class="arch-side" id="archSide"></aside></div>`;
    root.querySelectorAll(".agent").forEach(c => c.onclick = () => select(c.dataset.id));
    root.querySelectorAll(".src").forEach(c => c.onclick = () => highlightSource(c.dataset.id));
    root.querySelector("#playRun").onclick = play;
    select(sel);
  }
  const agentCard = (a, wide) => `<button class="agent ${wide ? "wide" : ""}" data-id="${a.id}"><span class="ag-i">${a.icon}</span><div><b>${e(a.name)}</b><small>${e(a.purpose)}</small></div></button>`;
  const srcChip = (s, k) => `<button class="src ${k}" data-id="${s.id}" title="${e(s.note)}"><b>${e(s.name)}</b><small>${e(s.note)}</small></button>`;

  function select(id) {
    sel = id; const a = EBI.ARCH.agents.find(x => x.id === id), root = document.getElementById("view-arch");
    root.querySelectorAll(".agent").forEach(c => c.classList.toggle("sel", c.dataset.id === id));
    root.querySelectorAll(".src").forEach(c => { c.classList.toggle("lit", a.connects.includes(c.dataset.id)); c.classList.toggle("dim", !a.connects.includes(c.dataset.id)); });
    const all = EBI.ARCH.rogersSystems.concat(EBI.ARCH.publicSources);
    const side = document.getElementById("archSide");
    side.innerHTML = `<div class="as-head"><span class="ag-i big">${a.icon}</span><div><h2>${e(a.name)}</h2><small class="muted">${e(a.layer)} agent</small></div></div>
      <p>${e(a.purpose)}</p>
      <details open><summary>How it's built</summary><ul>${a.built.map(x => `<li>${e(x)}</li>`).join("")}</ul><p class="small"><b>Model:</b> ${e(a.model)}</p></details>
      <details><summary>Tools</summary><ul>${a.tools.map(x => `<li>${e(x)}</li>`).join("")}</ul></details>
      <details open><summary>Connects to</summary><div class="conn">${a.connects.map(id => { const s = all.find(z => z.id === id); return `<span class="pill ${EBI.ARCH.publicSources.includes(s) ? "ext" : "int"}">${e(s.name)}</span>`; }).join("")}</div></details>
      <details><summary>Inputs → outputs</summary><p class="small">${a.inputs.map(e).join(", ")} → <b>${a.outputs.map(e).join(", ")}</b></p></details>
      <details><summary>Guardrails</summary><ul>${a.guardrails.map(x => `<li>${e(x)}</li>`).join("")}</ul></details>
      <div class="as-chat"><h4>💬 Chat with ${e(a.name)}</h4><div class="thread" id="aThread"></div>
        <div class="sugs">${a.samples.map(s => `<button class="chip-btn" data-q="${e(s.q)}">${e(s.q)}</button>`).join("")}</div>
        <div class="composer"><input id="aInput" placeholder="Ask how this agent works…" /><button class="primary" id="aSend">Send</button></div></div>`;
    thread[id] = thread[id] || [{ role: "bot", text: `Hi, I'm the ${a.name}. ${a.purpose}` }];
    drawThread();
    const go = async q => {
      q = q || side.querySelector("#aInput").value.trim(); if (!q) return; side.querySelector("#aInput").value = "";
      thread[id].push({ role: "user", text: q }, { role: "bot", typing: true }); drawThread();
      const r = await EBI.Chat.ask({ agentId: id, question: q, history: thread[id].filter(m => !m.typing).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })) });
      await EBI.UI.sleep(450); thread[id].pop(); thread[id].push({ role: "bot", ...r }); drawThread();
    };
    side.querySelector("#aSend").onclick = () => go();
    side.querySelector("#aInput").onkeydown = ev => { if (ev.key === "Enter") go(); };
    side.querySelectorAll("[data-q]").forEach(b => b.onclick = () => go(b.dataset.q));
  }
  function drawThread() {
    const t = document.getElementById("aThread"); if (!t) return;
    t.innerHTML = thread[sel].map(m => EBI.UI.msgHtml(m)).join(""); t.scrollTop = t.scrollHeight;
    t.querySelectorAll("[data-follow]").forEach(c => c.onclick = () => { document.getElementById("aInput").value = c.dataset.follow; document.getElementById("aSend").click(); });
  }
  function highlightSource(id) {
    const root = document.getElementById("view-arch");
    const users = EBI.ARCH.agents.filter(a => a.connects.includes(id)).map(a => a.id);
    root.querySelectorAll(".src").forEach(c => { c.classList.toggle("lit", c.dataset.id === id); c.classList.toggle("dim", c.dataset.id !== id); });
    root.querySelectorAll(".agent").forEach(c => { c.classList.toggle("sel", users.includes(c.dataset.id)); });
    const s = EBI.ARCH.rogersSystems.concat(EBI.ARCH.publicSources).find(x => x.id === id);
    EBI.UI.toast(`${s.name} is used by: ${users.map(u => EBI.ARCH.agents.find(a => a.id === u).name).join(", ")}`);
  }
  async function play() {
    if (playing) return; playing = true;
    const root = document.getElementById("view-arch");
    for (const f of EBI.ARCH.flow) {
      root.querySelectorAll(".flow li").forEach(li => li.classList.toggle("active", +li.dataset.step === f.step));
      select(f.agent);
      root.querySelector(`.agent[data-id="${f.agent}"]`).classList.add("pulse");
      await EBI.UI.sleep(1600);
      root.querySelector(`.agent[data-id="${f.agent}"]`).classList.remove("pulse");
    }
    root.querySelectorAll(".flow li").forEach(li => li.classList.remove("active"));
    EBI.UI.toast("✅ Brief approved and delivered to 7 executives at 7:00 AM (simulated).");
    playing = false;
  }
  return { render };
})();
