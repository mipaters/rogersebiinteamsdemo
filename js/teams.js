/* =====================================================================
   TEAMS EXPERIENCE (left rail + chat list + persistent EBI chat)
   ===================================================================== */
window.EBI = window.EBI || {};
EBI.Teams = (() => {
  let state = { pid: null, activeChat: null, tab: "chat", unread: true, thread: [] };
  const e = s => EBI.esc(s);
  const RAIL = [["Activity","🔔"],["Chat","💬"],["Teams","👥"],["Calendar","📅"],["Calls","📞"],["OneDrive","☁️"],["Apps","➕"]];

  function otherChats(p) {
    const peers = EBI.PERSONAS.filter(x => x.id !== p.id && x.name !== p.name).slice(0, 3);
    return [
      { id: "elt", name: "ELT Leadership", initials: "EL", color: "#6264A7", preview: "Agenda for Thursday's operating review is posted", time: "Mon" },
      ...peers.map((x, i) => ({ id: "p-" + x.id, name: EBI.displayName(x), initials: x.initials, color: x.color,
        preview: ["Can we sync before the 8:30?", "Sent you the updated deck", "Thanks, will follow up"][i], time: ["6:52 AM", "Mon", "Fri"][i] })),
      { id: "board", name: "Board prep: Q4", initials: "BP", color: "#8A8886", preview: "Draft pre-read v3 attached", time: "Fri" }
    ];
  }

  function render(pid) {
    state.pid = pid; state.activeChat = null; state.tab = "chat"; state.unread = true; state.thread = [];
    draw();
  }

  function draw() {
    const p = EBI.PERSONAS.find(x => x.id === state.pid);
    const root = document.getElementById("view-teams");
    root.innerHTML = `
      <div class="teams">
        <div class="teams-top"><div class="tt-left">⋮⋮⋮ <b>Microsoft Teams</b></div><div class="tt-search">🔍 Search</div>
          <div class="tt-me" title="${e(EBI.displayName(p))}"><span class="avatar sm" style="background:${p.color}">${p.initials}</span></div></div>
        <nav class="rail">${RAIL.map(([l, i]) => `<div class="rail-item ${l === "Chat" ? "active" : ""}"><span>${i}</span><small>${l}</small>${l === "Chat" && state.unread ? '<i class="badge">1</i>' : ""}${l === "Activity" ? '<i class="badge">3</i>' : ""}</div>`).join("")}</nav>
        <aside class="chatlist">
          <div class="cl-head"><h2>Chat</h2><span class="muted">⋯ ✎</span></div>
          <div class="cl-section">Pinned</div>
          ${chatRow({ id: "ebi", name: "EBI Daily Brief", initials: "EBI", color: "#DA291C", bot: true,
            preview: state.unread ? "☀️ Your brief is ready: " + EBI.BRIEFS[p.id].stories[0].title : "You opened today's brief", time: "7:00 AM" }, state.unread)}
          <div class="cl-section">Recent</div>
          ${otherChats(p).map(c => chatRow(c, false)).join("")}
        </aside>
        <section class="conv" id="conv">${state.activeChat ? conversation(p) : emptyConv(p)}</section>
      </div>`;
    root.querySelectorAll(".cl-row").forEach(r => r.onclick = () => openChat(r.dataset.id));
    wireConv(p);
  }

  const chatRow = (c, unread) => `
    <div class="cl-row ${state.activeChat === c.id ? "active" : ""} ${unread ? "unread" : ""}" data-id="${c.id}">
      <span class="avatar ${c.bot ? "bot" : ""}" style="background:${c.color}">${c.initials}</span>
      <div class="cl-body"><div class="cl-top"><span class="cl-name">${e(c.name)}${c.bot ? ' <span class="pill tiny">App</span>' : ""}</span><span class="cl-time">${c.time}</span></div>
      <div class="cl-prev">${e(c.preview)}</div></div>${unread ? '<i class="dot"></i>' : ""}</div>`;

  const emptyConv = p => `<div class="conv-empty"><div class="ce-icon">💬</div><h3>Good morning, ${e(EBI.firstName(p))}</h3>
    <p>Your <b>EBI Daily Brief</b> arrived at 7:00 AM. Open it from the pinned chat.</p>
    <button class="primary" id="openEbiFromEmpty">Open EBI Daily Brief</button></div>`;

  function openChat(id) {
    document.querySelectorAll(".ttoast").forEach(x => x.remove());
    state.activeChat = id; if (id === "ebi") state.unread = false; state.tab = "chat"; draw();
  }

  function conversation(p) {
    if (state.activeChat !== "ebi") {
      const c = otherChats(p).find(x => x.id === state.activeChat);
      return `<div class="conv-head"><span class="avatar" style="background:${c.color}">${c.initials}</span><h3>${e(c.name)}</h3></div>
        <div class="conv-body"><div class="msg other"><div class="bubble">${e(c.preview)}</div><div class="meta">${c.time}</div></div>
        <div class="demo-note">Demo shell: only the <b>EBI Daily Brief</b> chat is interactive.</div></div>`;
    }
    const tabs = [["chat", "Chat"], ["brief", "Daily Brief"], ["about", "About"]];
    return `<div class="conv-head"><span class="avatar bot" style="background:#DA291C">EBI</span><div><h3>EBI Daily Brief</h3><div class="muted small">Rogers Executive Business Intelligence · persistent chat</div></div>
        <div class="conv-tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${state.tab === k ? "active" : ""}">${l}</button>`).join("")}</div>
        <button class="ghost small" id="popOut" title="Open full page">↗ Full page</button></div>
      <div class="conv-body ${state.tab !== "chat" ? "no-pad" : ""}" id="convBody">${state.tab === "chat" ? chatTab(p) : state.tab === "brief" ? '<div id="embeddedBrief"></div>' : aboutTab(p)}</div>
      ${state.tab === "chat" ? `<div class="composer"><input id="tInput" placeholder="Ask EBI about your brief… e.g. '${e(EBI.BRIEFS[p.id].questions[0])}'" /><button class="primary" id="tSend">Send</button></div>` : ""}`;
  }

  function chatTab(p) {
    return `<div class="day-div"><span>Yesterday</span></div>
      <div class="msg bot"><span class="avatar bot xs" style="background:#DA291C">EBI</span><div class="mini-card">☀️ Your brief for Monday, December 7 · 3 stories · <a href="#" class="muted">View</a></div></div>
      <div class="day-div"><span>Today</span></div>
      <div class="msg bot"><span class="avatar bot xs" style="background:#DA291C">EBI</span><div><div class="meta">EBI Daily Brief · 7:00 AM</div>${card(p)}</div></div>
      <div id="tThread">${state.thread.map(m => EBI.UI.msgHtml(m)).join("")}</div>`;
  }

  function card(p) {
    const b = EBI.BRIEFS[p.id], pr = EBI.Store.prefs(p.id), s0 = b.stories[0];
    const kpis = b.kpis.filter(k => pr.kpis.includes(k.id)).slice(0, 4);
    const pri = EBI.PRIORITIES[s0.priority];
    return `<div class="acard">
      <div class="ac-head"><div><b>EBI Daily Brief</b> · Tuesday, December 8</div><div class="ac-badges"><span>⏱ ${b.readTime} read</span><span>🗓 Data D-1</span><span>✓ SME reviewed</span></div></div>
      <div class="ac-body">
        <p class="ac-greet">Good morning, ${e(EBI.firstName(p))}. ${e(b.greeting)}</p>
        <div class="ac-label">THE BIG STORY</div>
        <div class="ac-big"><span class="chip" style="--c:${pri.color}">${e(pri.label)}</span><h4>${e(s0.title)}</h4><p>${e(s0.summary)}</p></div>
        <div class="ac-label">ALSO TODAY</div>
        <ol class="ac-list">${b.stories.slice(1).map(s => `<li>${e(s.title)} ${s.isNew ? '<span class="pill new">New</span>' : '<span class="pill">No change</span>'}</li>`).join("")}</ol>
        <div class="ac-label">YOUR KPIs</div>
        <div class="ac-kpis">${kpis.map(k => `<div class="ac-kpi st-${k.status}"><small>${e(k.name)}</small><b>${e(k.value)}</b><span class="${k.good ? "good" : "bad"}">${e(k.delta)}</span></div>`).join("")}</div>
        <div class="ac-label">OUTSIDE-IN</div>
        <ul class="ac-news">${b.news.slice(0, 2).map(n => `<li>📰 ${e(n.headline)} <span class="muted">· ${e(n.source)}</span></li>`).join("")}</ul>
      </div>
      <div class="ac-actions"><button class="primary" data-act="open">Open Daily Brief</button><button data-act="ask">Ask EBI</button><button data-act="customize">Customize</button></div>
      <div class="ac-foot">Powered by Rogers EBI data · AI-written, SME-approved · Internal figures are synthetic for this demo <span class="fb">👍 👎</span></div>
    </div>`;
  }

  function aboutTab(p) {
    const pr = EBI.Store.prefs(p.id);
    return `<div class="about"><h3>About your EBI Daily Brief</h3>
      <table class="kv"><tr><td>Delivered</td><td>${pr.delivery.time} ET daily via ${pr.delivery.channel}</td></tr>
      <tr><td>Data</td><td>${EBI.DATA_AS_OF}</td></tr><tr><td>Reviewed by</td><td>Rogers EBI business SME (pilot: human approval before every send)</td></tr>
      <tr><td>Personalised for</td><td>${e(p.title)}: ${e(p.lens)}</td></tr>
      <tr><td>Sources</td><td>Certified Rogers KPIs + outside-in public sources (attributed)</td></tr></table>
      <p class="muted">Change what you see, how much detail, and when it arrives from <b>Customize</b> on the Daily Brief tab.</p></div>`;
  }

  function wireConv(p) {
    const root = document.getElementById("view-teams");
    const b0 = root.querySelector("#openEbiFromEmpty"); if (b0) b0.onclick = () => openChat("ebi");
    root.querySelectorAll(".conv-tabs button").forEach(b => b.onclick = () => { state.tab = b.dataset.tab; draw(); });
    const po = root.querySelector("#popOut"); if (po) po.onclick = () => EBI.App.setView("brief");
    root.querySelectorAll(".acard [data-act]").forEach(btn => btn.onclick = () => {
      const a = btn.dataset.act;
      if (a === "open") { state.tab = "brief"; draw(); }
      if (a === "ask") root.querySelector("#tInput").focus();
      if (a === "customize") { state.tab = "brief"; draw(); EBI.Brief.openCustomize(p.id); }
    });
    const eb = root.querySelector("#embeddedBrief"); if (eb) EBI.Brief.render(eb, p.id, { embedded: true });
    const inp = root.querySelector("#tInput"), send = root.querySelector("#tSend");
    if (inp) {
      const go = async () => {
        const q = inp.value.trim(); if (!q) return; inp.value = "";
        state.thread.push({ role: "user", text: q }); refreshThread();
        state.thread.push({ role: "bot", typing: true }); refreshThread();
        const hist = state.thread.filter(m => !m.typing).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.text }));
        const r = await EBI.Chat.ask({ personaId: p.id, question: q, history: hist });
        await EBI.UI.sleep(500);
        state.thread.pop(); state.thread.push({ role: "bot", ...r }); refreshThread();
      };
      send.onclick = go; inp.onkeydown = ev => { if (ev.key === "Enter") go(); };
    }
    const body = root.querySelector("#convBody"); if (body && state.tab === "chat") body.scrollTop = body.scrollHeight;
  }

  function refreshThread() {
    const t = document.getElementById("tThread"); if (!t) return;
    t.innerHTML = state.thread.map(m => EBI.UI.msgHtml(m)).join("");
    t.querySelectorAll("[data-follow]").forEach(c => c.onclick = () => { const i = document.getElementById("tInput"); i.value = c.dataset.follow; document.getElementById("tSend").click(); });
    const body = document.getElementById("convBody"); body.scrollTop = body.scrollHeight;
  }

  function notify() {
    const p = EBI.PERSONAS.find(x => x.id === state.pid), b = EBI.BRIEFS[p.id];
    state.unread = true; if (state.activeChat === "ebi") state.activeChat = null; draw();
    EBI.UI.teamsToast({ title: "EBI Daily Brief", body: `Good morning, ${EBI.firstName(p)}. Your brief is ready. Big story: ${b.stories[0].title}`,
      onClick: () => { EBI.App.setView("teams"); openChat("ebi"); } });
  }
  function refreshCard() {
    if (EBI.App.device === "phone") return EBI.Phone.refresh(); if (state.activeChat === "ebi" && state.tab !== "brief") draw(); else if (!state.activeChat) draw(); }
  return { render, notify, openChat, refreshCard };
})();
