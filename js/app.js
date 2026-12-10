/* =====================================================================
   APP SHELL — persona picker, view switching, shared UI helpers.
   ===================================================================== */
window.EBI = window.EBI || {};
EBI.esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

EBI.UI = {
  sleep: ms => new Promise(r => setTimeout(r, ms)),
  msgHtml(m) {
    if (m.typing) return `<div class="msg bot"><div class="bubble typing"><i></i><i></i><i></i></div></div>`;
    if (m.role === "user") return `<div class="msg user"><div class="bubble">${EBI.esc(m.text)}</div></div>`;
    const src = m.sources && m.sources.length ? `<div class="srcs">Sources: ${m.sources.map(EBI.esc).join(" · ")}</div>` : "";
    const fu = m.followups ? `<div class="sugs">${m.followups.map(f => `<button class="chip-btn" data-follow="${EBI.esc(f)}">${EBI.esc(f)}</button>`).join("")}</div>` : "";
    const note = m.note ? `<div class="srcs">${EBI.esc(m.note)}</div>` : "";
    return `<div class="msg bot"><div class="bubble">${EBI.esc(m.text).replace(/\n/g, "<br>")}${src}${note}</div>${fu}</div>`;
  },
  toast(text) {
    const h = document.getElementById("toastHost"), t = document.createElement("div");
    t.className = "toast"; t.textContent = text; h.appendChild(t);
    setTimeout(() => t.classList.add("out"), 3200); setTimeout(() => t.remove(), 3700);
  },
  teamsToast({ title, body, onClick }) {
    const h = document.getElementById("toastHost"), t = document.createElement("div");
    t.className = "ttoast"; t.innerHTML = `<div class="tt-app"><span class="avatar bot xs" style="background:#DA291C">EBI</span> Microsoft Teams · now</div><b>${EBI.esc(title)}</b><p>${EBI.esc(body)}</p><small>Click to open</small>`;
    t.onclick = () => { onClick && onClick(); t.remove(); }; h.appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 500); }, 9000);
  },
  phoneHost() { return EBI.Phone && EBI.Phone.active() ? document.getElementById("phOverlay") : null; },
  drawer(title, html, wireFn) {
    const host = document.getElementById("drawerHost");
    host.innerHTML = `<div class="scrim"></div><aside class="drawer"><div class="dr-head"><h3>${title}</h3><button class="icon" data-close>✕</button></div><div class="dr-body">${html}</div></aside>`;
    const close = () => host.innerHTML = "";
    host.querySelector(".scrim").onclick = close; host.querySelector("[data-close]").onclick = close;
    wireFn && wireFn(host.querySelector(".dr-body"));
    return { close, body: host.querySelector(".dr-body") };
  },
  modal(html, actions = []) {
    const host = document.getElementById("modalHost");
    host.innerHTML = `<div class="scrim"></div><div class="modal">${html}<div class="m-actions"><button data-cancel>Cancel</button>${actions.map((a, i) => `<button class="${a.primary ? "primary" : ""}" data-a="${i}">${a.label}</button>`).join("")}</div></div>`;
    const close = () => host.innerHTML = "";
    host.querySelector(".scrim").onclick = close; host.querySelector("[data-cancel]").onclick = close;
    host.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { actions[+b.dataset.a].fn(); close(); });
  },
  askDrawer(pid, prefill) {
    if (EBI.UI.phoneHost()) return EBI.Phone.ask(prefill);
    const b = EBI.BRIEFS[pid], hist = [];
    const d = EBI.UI.drawer("💬 Ask EBI", `<p class="muted small">Answers come only from your approved brief and certified metrics. Anything else is routed to an analyst.</p>
      <div class="thread" id="dThread"></div><div class="sugs">${b.questions.map(q => `<button class="chip-btn" data-q="${EBI.esc(q)}">${EBI.esc(q)}</button>`).join("")}</div>
      <div class="composer"><input id="dInput" placeholder="Ask about your brief…" /><button class="primary" id="dSend">Send</button></div>`);
    const t = d.body.querySelector("#dThread"), inp = d.body.querySelector("#dInput");
    const draw = () => { t.innerHTML = hist.map(EBI.UI.msgHtml).join(""); t.scrollTop = t.scrollHeight; t.querySelectorAll("[data-follow]").forEach(c => c.onclick = () => go(c.dataset.follow)); };
    const go = async q => {
      q = q || inp.value.trim(); if (!q) return; inp.value = "";
      hist.push({ role: "user", text: q }, { role: "bot", typing: true }); draw();
      const r = await EBI.Chat.ask({ personaId: pid, question: q, history: hist.filter(m => !m.typing).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })) });
      await EBI.UI.sleep(450); hist.pop(); hist.push({ role: "bot", ...r }); draw();
    };
    d.body.querySelector("#dSend").onclick = () => go(); inp.onkeydown = ev => { if (ev.key === "Enter") go(); };
    d.body.querySelectorAll("[data-q]").forEach(x => x.onclick = () => go(x.dataset.q));
    if (prefill) go(prefill); else inp.focus();
  }
};

EBI.App = (() => {
  let pid = "ceo", view = "teams", device = "phone";
  function renderUser() { device === "phone" ? EBI.Phone.render(pid) : EBI.Teams.render(pid); }
  function notifyUser() { device === "phone" ? EBI.Phone.notify() : EBI.Teams.notify(); }
  function setDevice(d) {
    device = d; EBI.Store.setSettings({ device: d });
    document.querySelectorAll("#deviceToggle button").forEach(b => b.classList.toggle("active", b.dataset.device === d));
    renderUser(); if (view === "teams") setTimeout(notifyUser, 500);
  }
  function picker() {
    const el = document.getElementById("personaPicker");
    el.innerHTML = `<span class="pp-l">Viewing as</span>` + EBI.PERSONAS.map(p => `<button class="pp ${p.id === pid ? "active" : ""}" data-p="${p.id}" title="${EBI.esc(EBI.displayName(p))} · ${EBI.esc(p.title)}"><span class="avatar xs" style="background:${p.color}">${p.initials}</span>${p.role}</button>`).join("");
    el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => setPersona(b.dataset.p));
  }
  function setPersona(id) {
    pid = id; picker(); document.getElementById("drawerHost").innerHTML = "";
    renderUser();
    EBI.Brief.render(document.getElementById("view-brief"), pid, {});
    setTimeout(() => { if (view === "teams") notifyUser(); }, 700);
  }
  function setView(v) {
    view = v;
    document.querySelectorAll(".view").forEach(s => s.classList.toggle("active", s.id === "view-" + v));
    document.querySelectorAll(".view-toggle button").forEach(b => b.classList.toggle("active", b.dataset.view === v));
    document.getElementById("deviceToggle").style.visibility = v === "teams" ? "visible" : "hidden";
    if (v === "teams" && device === "phone") EBI.Phone.fit();
    if (v === "brief") EBI.Brief.render(document.getElementById("view-brief"), pid, {});
    if (v === "arch") EBI.Arch.render();
    window.scrollTo(0, 0);
  }
  function settings() {
    const s = EBI.Store.settings();
    EBI.UI.modal(`<h3>⚙ Demo settings</h3>
      <label class="cb"><input type="checkbox" id="sTitles" ${EBI.USE_ROLE_TITLES_ONLY ? "checked" : ""}> Show role titles only (hide executive names)</label>
      <h4>Live AI mode (optional)</h4><p class="muted small">Off by default: chat uses grounded offline answers. For a live model, enter an Azure OpenAI endpoint. Use only a demo key, because it is stored in this browser.</p>
      <label class="cb"><input type="checkbox" id="sLive" ${s.liveMode ? "checked" : ""}> Use live Azure OpenAI</label>
      <label>Endpoint</label><input id="sEp" placeholder="https://your-resource.openai.azure.com" value="${EBI.esc(s.endpoint || "")}">
      <label>Deployment</label><input id="sDep" placeholder="gpt-4o" value="${EBI.esc(s.deployment || "")}">
      <label>API version</label><input id="sVer" placeholder="2024-10-21" value="${EBI.esc(s.apiVersion || "")}">
      <label>API key</label><input id="sKey" type="password" value="${EBI.esc(s.apiKey || "")}">
      <h4>Reset</h4><button id="sReset">Clear all saved customisations</button>`,
      [{ label: "Save", primary: true, fn: () => {
        EBI.USE_ROLE_TITLES_ONLY = document.getElementById("sTitles").checked;
        EBI.Store.setSettings({ roleTitles: EBI.USE_ROLE_TITLES_ONLY, liveMode: document.getElementById("sLive").checked, endpoint: document.getElementById("sEp").value.trim(),
          deployment: document.getElementById("sDep").value.trim(), apiVersion: document.getElementById("sVer").value.trim(), apiKey: document.getElementById("sKey").value.trim() });
        setPersona(pid); setView(view); EBI.UI.toast("Settings saved.");
      } }]);
    document.getElementById("sReset").onclick = () => { localStorage.removeItem("rogers-ebi-demo-v1"); location.reload(); };
  }
  function init() {
    const setBar = () => document.documentElement.style.setProperty("--bar-h", document.querySelector(".demo-bar").offsetHeight + "px");
    setBar(); window.addEventListener("resize", setBar);
    EBI.USE_ROLE_TITLES_ONLY = !!EBI.Store.settings().roleTitles;
    const qp = new URLSearchParams(location.search);
    if (qp.get("persona") && EBI.BRIEFS[qp.get("persona")]) pid = qp.get("persona");
    document.querySelectorAll(".view-toggle button").forEach(b => b.onclick = () => setView(b.dataset.view));
    document.getElementById("replayNotif").onclick = () => { setView("teams"); notifyUser(); };
    device = EBI.Store.settings().device || (qp.get("device") === "desktop" ? "desktop" : "phone");
    if (qp.get("device")) device = qp.get("device") === "desktop" ? "desktop" : "phone";
    document.querySelectorAll("#deviceToggle button").forEach(b => { b.classList.toggle("active", b.dataset.device === device); b.onclick = () => setDevice(b.dataset.device); });
    document.getElementById("openSettings").onclick = settings;
    setPersona(pid);
    if (qp.get("view")) setView(qp.get("view"));
  }
  return { init, setView, get pid() { return pid; }, get device() { return device; } };
})();
document.addEventListener("DOMContentLoaded", EBI.App.init);
