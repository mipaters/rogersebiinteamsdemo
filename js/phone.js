/* =====================================================================
   PHONE EXPERIENCE — Teams mobile on an executive's phone.
   Screens: lock (7:00 AM notification) -> chat list -> EBI chat -> Daily Brief.
   Overlays (Customize, Share, Flag...) open as bottom sheets inside the phone.
   A presenter rail on the left jumps between scenes and shows which agent
   is working behind each step.
   ===================================================================== */
window.EBI = window.EBI || {};
EBI.Phone = (() => {
  const e = s => EBI.esc(s);
  let st = { pid: null, screen: "lock", notif: false, thread: [], unread: true, briefOpen: false };

  const SCENES = [
    { id: "lock",  title: "7:00 AM: the brief arrives", agent: "composer", talk: "A Teams notification lands on the lock screen. Nothing new to install: it's Teams, on the phone they already carry." },
    { id: "list",  title: "Pinned in Teams chat", agent: "composer", talk: "EBI Daily Brief is a persistent, pinned chat. Yesterday's briefs are one scroll up." },
    { id: "chat",  title: "Read the card, ask a question", agent: "orchestrator", talk: "The card gives the Big Story, KPIs and outside-in news in under a minute. Follow-ups are answered from certified data, with sources." },
    { id: "brief", title: "Open the full Daily Brief", agent: "explainer", talk: "Tapping Open Daily Brief opens the full brief alongside. Each story shows what changed, why it matters, the evidence and what we don't know yet." },
    { id: "customize", title: "Make it mine", agent: "ranker", talk: "Executives choose sections, detail level, KPIs, topics and delivery time. Tomorrow's brief remembers." }
  ];

  const active = () => document.querySelector("#view-teams.active .phone") !== null;

  function render(pid) {
    st = { pid, screen: "lock", notif: false, thread: [], unread: true, briefOpen: false };
    const root = document.getElementById("view-teams");
    root.innerHTML = `<div class="ph-stage">
      <div class="ph-left"><div class="ph-cap">📱 ${e(EBI.displayName(EBI.PERSONAS.find(x => x.id === pid)))}'s phone · Microsoft Teams</div>
        <div class="ph-scale" id="phScale">
        <div class="phone"><div class="ph-notch"></div>
          <div class="ph-screen" id="phScreen"></div>
          <div class="ph-overlay" id="phOverlay"></div>
          <div class="ph-toasts" id="phToasts"></div>
          <div class="ph-home"></div>
        </div></div></div>
      <div class="ph-right">
        <div class="ph-steps">${SCENES.map((x, i) => `<button data-scene="${x.id}"><span class="fn">${i + 1}</span>${e(x.title)}</button>`).join("")}</div>
        <div class="ph-pane" id="phPane"></div>
      </div>
    </div>`;
    root.querySelectorAll("[data-scene]").forEach(li => li.onclick = () => goScene(li.dataset.scene));
    fit(); window.addEventListener("resize", fit);
    draw();
  }

  function fit() {
    const s = document.getElementById("phScale"); if (!s) return;
    const avail = window.innerHeight - (document.querySelector(".demo-bar").offsetHeight) - 70;
    const k = Math.min(1, avail / 880);
    s.style.transform = `scale(${k})`; s.style.height = (880 * k) + "px"; s.style.width = (420 * k) + "px";
  }

  function goScene(id) {
    closeOverlay();
    if (id === "brief" || id === "customize") { st.screen = "chat"; st.unread = false; openBrief(); if (id === "customize") setTimeout(() => EBI.Brief.openCustomize(st.pid), 200); markScene(id); return; }
    st.screen = id; if (id === "chat") st.unread = false;
    if (id === "lock") { st.notif = true; st.briefOpen = false; }
    draw();
  }
  function openBrief() { st.briefOpen = true; draw(); const pn = document.getElementById("phPane"); if (pn) pn.scrollTop = 0; markScene("brief"); }
  function markScene(id) { document.querySelectorAll(".ph-steps button").forEach(b => b.classList.toggle("active", b.dataset.scene === id)); }

  const status = dark => `<div class="ph-status ${dark ? "dark" : ""}"><span>${st.screen === "lock" ? "" : "7:02"}</span><span class="ph-sig">5G ▂▄▆█ ▭</span></div>`;

  function draw() {
    const p = EBI.PERSONAS.find(x => x.id === st.pid), sc = document.getElementById("phScreen");
    if (!sc) return;
    markScene(st.briefOpen ? "brief" : st.screen);
    sc.className = "ph-screen scr-" + st.screen;
    pane(p);
    if (st.screen === "lock") sc.innerHTML = lock(p);
    if (st.screen === "list") sc.innerHTML = list(p);
    if (st.screen === "chat") sc.innerHTML = chat(p);
    wire(p);
  }

  /* ---------------- Lock screen ---------------- */
  function lock(p) {
    const b = EBI.BRIEFS[p.id];
    return `${status(true)}<div class="lk">
      <div class="lk-date">Tuesday, December 8</div><div class="lk-time">7:00</div>
      <div class="lk-notifs">
        ${st.notif ? `<div class="lk-n main" data-go="chat"><div class="lk-n-h"><span class="lk-app">T</span>TEAMS<span>now</span></div>
          <b>EBI Daily Brief</b><p>☀️ Good morning, ${e(EBI.firstName(p))}. Your brief is ready (${b.readTime} read). Big story: ${e(b.stories[0].title)}</p></div>` : ""}
        <div class="lk-n faded"><div class="lk-n-h"><span class="lk-app ol">O</span>OUTLOOK<span>6:45 AM</span></div><b>${e(b.calendar[0].title)}</b><p>Today at ${e(b.calendar[0].time)} AM</p></div>
      </div>
      <div class="lk-unlock" data-go="list">Swipe up to open</div></div>`;
  }

  /* ---------------- Chat list ---------------- */
  function list(p) {
    const others = EBI.PERSONAS.filter(x => x.id !== p.id && x.name !== p.name).slice(0, 3);
    const rows = [
      { n: "ELT Leadership", i: "EL", c: "#6264A7", pv: "Agenda for Thursday's operating review is posted", t: "Mon" },
      ...others.map((x, k) => ({ n: EBI.displayName(x), i: x.initials, c: x.color, pv: ["Can we sync before the 8:30?", "Sent you the updated deck", "Thanks, will follow up"][k], t: ["6:52", "Mon", "Fri"][k] })),
      { n: "Board prep: Q4", i: "BP", c: "#8A8886", pv: "Draft pre-read v3 attached", t: "Fri" }
    ];
    const b = EBI.BRIEFS[p.id];
    return `${status()}<div class="tm-head"><span class="avatar sm" style="background:${p.color}">${p.initials}</span><h2>Chat</h2><span class="tm-icons">🔍 ⚲ ✎</span></div>
      <div class="tm-filters"><span class="on">Unread</span><span>Chats</span><span>Channels</span><span>Meetings</span></div>
      <div class="tm-scroll">
        <div class="tm-sec">Pinned</div>
        <div class="tm-row ${st.unread ? "unread" : ""}" data-go="chat"><span class="avatar bot" style="background:#DA291C">EBI</span>
          <div class="tm-b"><div class="tm-t"><b>EBI Daily Brief</b><span>7:00</span></div><div class="tm-p">${st.unread ? "☀️ Your brief is ready: " + e(b.stories[0].title) : "You opened today's brief"}</div></div>${st.unread ? '<i class="tm-dot"></i>' : ""}</div>
        <div class="tm-sec">Recent</div>
        ${rows.map(r => `<div class="tm-row" data-other="1"><span class="avatar" style="background:${r.c}">${r.i}</span><div class="tm-b"><div class="tm-t"><b>${e(r.n)}</b><span>${r.t}</span></div><div class="tm-p">${e(r.pv)}</div></div></div>`).join("")}
      </div>${tabbar()}`;
  }
  const tabbar = () => `<nav class="tm-tabs">${[["🔔", "Activity", 3], ["💬", "Chat", st.unread ? 1 : 0], ["👥", "Teams"], ["📅", "Calendar"], ["⋯", "More"]]
    .map(([i, l, n]) => `<span class="${l === "Chat" ? "on" : ""}">${i}${n ? `<i>${n}</i>` : ""}<small>${l}</small></span>`).join("")}</nav>`;

  /* ---------------- EBI chat ---------------- */
  function chat(p) {
    const b = EBI.BRIEFS[p.id];
    return `${status()}<div class="tc-head"><button class="ph-back" data-go="list">‹</button><span class="avatar bot sm" style="background:#DA291C">EBI</span>
        <div><b>EBI Daily Brief</b><small>Rogers EBI · App</small></div><span class="tc-tabs"><span class="on">Chat</span><span data-act="open">Brief ↗</span></span></div>
      <div class="tc-body" id="tcBody">
        <div class="tc-day">Yesterday</div>
        <div class="tc-mini">☀️ Your brief for Monday, Dec 7 · 3 stories</div>
        <div class="tc-day">Today 7:00 AM</div>
        ${card(p)}
        <div id="phThread">${st.thread.map(EBI.UI.msgHtml).join("")}</div>
      </div>
      <div class="tc-sugs">${b.questions.slice(0, 3).map(q => `<button class="chip-btn" data-q="${e(q)}">${e(q)}</button>`).join("")}</div>
      <div class="tc-compose"><span>＋</span><input id="phInput" placeholder="Ask EBI…"/><button id="phSend">➤</button></div>`;
  }
  function card(p) {
    const b = EBI.BRIEFS[p.id], pr = EBI.Store.prefs(p.id), s0 = b.stories[0], pri = EBI.PRIORITIES[s0.priority];
    const kpis = b.kpis.filter(k => pr.kpis.includes(k.id)).slice(0, 4);
    return `<div class="mcard">
      <div class="mc-h"><b>EBI Daily Brief</b><small>Tue, Dec 8 · ⏱ ${b.readTime} · ✓ SME reviewed</small></div>
      <div class="mc-b">
        <p>Good morning, ${e(EBI.firstName(p))}. ${e(b.greeting)}</p>
        <div class="mc-l">THE BIG STORY</div>
        <div class="mc-big"><span class="chip" style="--c:${pri.color}">${e(pri.label)}</span><b>${e(s0.title)}</b></div>
        <div class="mc-l">ALSO TODAY</div>
        <ol>${b.stories.slice(1).map(s => `<li>${e(s.title)}</li>`).join("")}</ol>
        <div class="mc-l">YOUR KPIs</div>
        <div class="mc-k">${kpis.map(k => `<div class="st-${k.status}"><small>${e(k.name)}</small><b>${e(k.value)}</b><span class="${k.good ? "good" : "bad"}">${e(k.delta)}</span></div>`).join("")}</div>
        <div class="mc-l">OUTSIDE-IN</div>
        <div class="mc-n">📰 ${e(b.news[0].headline)}</div>
      </div>
      <div class="mc-a"><button class="primary" data-act="open">Open Daily Brief ↗</button><button data-act="ask">Ask EBI</button><button data-act="cust">Customize</button></div>
      <div class="mc-f">AI-written, SME-approved · demo data is synthetic</div></div>`;
  }

  /* ---------------- Right-hand pane (laptop screen) ---------------- */
  function pane(p) {
    const pn = document.getElementById("phPane"); if (!pn) return;
    if (st.briefOpen) { EBI.Brief.render(pn, p.id, {}); return; }
    const sc = SCENES.find(x => x.id === st.screen) || SCENES[0];
    const ag = EBI.ARCH.agents.find(a => a.id === sc.agent);
    const b = EBI.BRIEFS[p.id];
    pn.innerHTML = `<div class="pp-intro">
      <div class="b-kicker">ROGERS EBI · EXECUTIVE DAILY BRIEF</div>
      <h1>${e(EBI.firstName(p))}'s morning, on the phone they already carry</h1>
      <p class="muted">${e(p.title)} · ${e(p.lens)}</p>
      <div class="pp-now"><div class="pp-now-l">WHAT'S HAPPENING NOW</div><h3>${e(sc.title)}</h3><p>${e(sc.talk)}</p>
        <div class="pp-agent"><span class="ag-i">${ag.icon}</span><div><b>Behind the scenes: ${e(ag.name)}</b><small>${e(ag.purpose)}</small></div></div></div>
      <div class="pp-grid">
        <div><b>⏱ ${b.readTime}</b><small>to understand what matters today</small></div>
        <div><b>${b.stories.filter(x => x.isNew).length} new</b><small>stories, ranked for ${e(EBI.firstName(p))}</small></div>
        <div><b>${b.kpis.length} KPIs</b><small>certified data, as of D-1</small></div>
        <div><b>✓ SME</b><small>reviewed before 7:00 AM</small></div>
      </div>
      <p class="pp-hint">👈 ${st.screen === "lock" ? "Tap the notification on the phone to open the brief." : st.screen === "list" ? "Tap the pinned EBI Daily Brief chat." : "Tap <b>Open Daily Brief ↗</b> on the card to open the full brief here, or ask EBI a question in the chat."}</p>
    </div>`;
  }

  function wire(p) {
    const sc = document.getElementById("phScreen");
    sc.querySelectorAll("[data-go]").forEach(x => x.onclick = () => { if (x.dataset.go === "chat") st.unread = false; if (x.dataset.go === "lock" || x.dataset.go === "list") st.briefOpen = st.briefOpen && x.dataset.go !== "lock"; st.screen = x.dataset.go; closeOverlay(); draw(); });
    sc.querySelectorAll("[data-other]").forEach(x => x.onclick = () => toast("Demo: only the EBI Daily Brief chat is interactive."));
    sc.querySelectorAll("[data-act=ask]").forEach(x => x.onclick = () => { if (st.screen !== "chat") { st.screen = "chat"; st.unread = false; draw(); } document.getElementById("phInput").focus(); });
    sc.querySelectorAll("[data-act=cust]").forEach(x => x.onclick = () => goScene("customize"));
    sc.querySelectorAll("[data-act=open]").forEach(x => x.onclick = () => openBrief());
    sc.querySelectorAll("[data-q]").forEach(x => x.onclick = () => send(x.dataset.q));
    const inp = sc.querySelector("#phInput");
    if (inp) { sc.querySelector("#phSend").onclick = () => send(); inp.onkeydown = ev => { if (ev.key === "Enter") send(); }; scrollChat(); }
  }

  async function send(q) {
    const inp = document.getElementById("phInput");
    q = q || (inp && inp.value.trim()); if (!q) return; if (inp) inp.value = "";
    st.thread.push({ role: "user", text: q }, { role: "bot", typing: true }); redrawThread();
    const r = await EBI.Chat.ask({ personaId: st.pid, question: q, history: st.thread.filter(m => !m.typing).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })) });
    await EBI.UI.sleep(500); st.thread.pop(); st.thread.push({ role: "bot", ...r }); redrawThread();
  }
  function redrawThread() {
    const t = document.getElementById("phThread"); if (!t) return;
    t.innerHTML = st.thread.map(EBI.UI.msgHtml).join("");
    t.querySelectorAll("[data-follow]").forEach(c => c.onclick = () => send(c.dataset.follow));
    scrollChat();
  }
  const scrollChat = () => { const b = document.getElementById("tcBody"); if (b) b.scrollTop = b.scrollHeight; };

  /* Called from Brief "Ask EBI" buttons while in phone mode */
  function ask(q) { document.getElementById("drawerHost").innerHTML = ""; closeOverlay(); if (st.screen !== "chat") { st.screen = "chat"; st.unread = false; draw(); } if (q) send(q); else document.getElementById("phInput").focus(); }

  function notify() {
    st.screen = "lock"; st.notif = false; st.unread = true; st.briefOpen = false; st.thread = []; closeOverlay(); draw();
    setTimeout(() => { st.notif = true; draw(); const ph = document.querySelector(".phone"); ph && ph.classList.add("buzz"); setTimeout(() => ph && ph.classList.remove("buzz"), 700); }, 600);
  }
  function refresh() { if (st.screen === "chat") { const keep = st.briefOpen; const sc = document.getElementById("phScreen"); sc.innerHTML = chat(EBI.PERSONAS.find(x => x.id === st.pid)); wire(EBI.PERSONAS.find(x => x.id === st.pid)); } }
  function closeOverlay() { const o = document.getElementById("phOverlay"); if (o) o.innerHTML = ""; }
  function toast(text) {
    const h = document.getElementById("phToasts"); if (!h) return EBI.UI.toast(text);
    const t = document.createElement("div"); t.className = "ph-toast"; t.textContent = text; h.appendChild(t);
    setTimeout(() => t.classList.add("out"), 2600); setTimeout(() => t.remove(), 3000);
  }
  return { render, notify, active, ask, refresh, toast, fit };
})();
