/* =====================================================================
   DAILY BRIEF PAGE — full brief + customisation + story actions.
   Used both full-page and embedded as a Teams tab.
   ===================================================================== */
window.EBI = window.EBI || {};
EBI.Brief = (() => {
  const e = s => EBI.esc(s);
  let mounts = [];

  function render(el, pid, opts = {}) {
    mounts = mounts.filter(m => document.body.contains(m.el) && m.el !== el);
    mounts.push({ el, pid, opts });
    draw(el, pid, opts);
  }
  function rerenderAll() { mounts = mounts.filter(m => document.body.contains(m.el)); mounts.forEach(m => draw(m.el, m.pid, m.opts)); EBI.Teams.refreshCard(); }

  function draw(el, pid, opts) {
    const p = EBI.PERSONAS.find(x => x.id === pid), b = EBI.BRIEFS[pid], pr = EBI.Store.prefs(pid);
    const order = pr.sections.filter(s => !pr.hidden.includes(s));
    el.innerHTML = `<div class="brief ${opts.embedded ? "embedded" : ""} detail-${pr.detail}">
      <header class="b-hero">
        <div class="b-hero-l">
          <div class="b-kicker">ROGERS EBI · EXECUTIVE DAILY BRIEF</div>
          <h1>Good morning, ${e(EBI.firstName(p))}</h1>
          <p class="b-greet">${e(b.greeting)}</p>
          <div class="b-meta"><span>Tuesday, December 8, 2026</span><span>⏱ ${b.readTime} read</span><span>🗓 Data as of ${e(EBI.DATA_AS_OF)}</span><span>✓ Reviewed by EBI SME</span><span>👤 ${e(p.title)}</span></div>
        </div>
        <div class="b-hero-r">
          <button class="light" data-b="customize">⚙ Customize view</button>
          <button class="light" data-b="ask">💬 Ask EBI</button>
          <button class="light" data-b="print">🖨 Print</button>
          <button class="light" data-b="share">↗ Share</button>
        </div>
      </header>
      <div class="b-trust">🔒 Powered by Rogers EBI certified data · Numbers are checked by code, words are written by AI, and a Rogers SME approves before delivery · <b>Internal figures in this demo are synthetic.</b></div>
      <div class="b-sections">${order.map(s => section(s, p, b, pr)).join("") || '<div class="empty">All sections are hidden. Use Customize view to add some back.</div>'}</div>
      <footer class="b-foot">Was this brief useful? <button class="chip-btn" data-fb="up">👍 Yes</button><button class="chip-btn" data-fb="down">👎 Not today</button> · Brief ID RGR-EBI-20261208-${pid.toUpperCase()} · archived for audit</footer>
    </div>`;
    wire(el, p, b);
  }

  function section(key, p, b, pr) {
    const title = EBI.Store.SECTION_LABELS[key];
    const wrap = (inner, cls = "") => `<section class="b-sec ${cls}" data-sec="${key}"><h2>${title}</h2>${inner}</section>`;
    switch (key) {
      case "bigstory": return wrap(story(b.stories[0], pr, true), "sec-big");
      case "big3": return wrap(`<div class="big3">${b.stories.map((s, i) => `<a class="b3" href="#${s.id}" data-jump="${s.id}"><span class="b3n">${i + 1}</span><div><b>${e(s.title)}</b><small>${e(EBI.PRIORITIES[s.priority].label)} · ${s.isNew ? "New today" : "No material change"}</small></div></a>`).join("")}</div>
        <div class="others">${b.stories.slice(1).map(s => story(s, pr, false)).join("")}</div>`);
      case "takeaways": return wrap(`<ul class="tldr">${b.takeaways.map(t => `<li>${e(t)}</li>`).join("")}</ul>`);
      case "kpis": {
        const ks = b.kpis.filter(k => pr.kpis.includes(k.id));
        return wrap(`<div class="kpi-grid">${ks.map(k => `<button class="kpi st-${k.status}" data-kpi="${e(k.name)}" title="Ask EBI about ${e(k.name)}">
          <div class="kpi-top"><small>${e(k.name)}</small><i class="sdot"></i></div><div class="kpi-val">${e(k.value)}</div>
          <div class="kpi-delta ${k.good ? "good" : "bad"}">${k.dir === "up" ? "▲" : k.dir === "down" ? "▼" : "●"} ${e(k.delta)}</div>
          ${EBI.Charts.sparkline(k.spark, { color: k.good ? "#2E7D32" : "#DA291C" })}</button>`).join("") || '<div class="empty">No KPIs selected.</div>'}</div>
          <div class="legend"><span><i class="sdot on"></i>On track</span><span><i class="sdot watch"></i>Watch</span><span><i class="sdot off"></i>Off track</span><span class="muted">Click a KPI to ask about it</span></div>`);
      }
      case "news": {
        const ns = b.news.filter(n => pr.topics.includes(n.tag));
        return wrap(`<div class="news">${ns.map(n => `<article class="news-item"><div class="ni-top"><span class="tag">${e(n.tag)}</span>${n.verified ? '<span class="pill ok">Public source</span>' : '<span class="pill warn">Sample headline</span>'}<span class="muted small">${e(n.source)} · ${e(n.date)}</span></div>
          <h4>${n.url ? `<a href="${n.url}" target="_blank" rel="noopener">${e(n.headline)} ↗</a>` : e(n.headline)}</h4><p><b>Why it matters to you:</b> ${e(n.why)}</p></article>`).join("") || '<div class="empty">No news in your selected topics today.</div>'}</div>
          <div class="muted small">Outside-in items are source-attributed and kept separate from internal facts. Sample headlines would be replaced by the live feed.</div>`);
      }
      case "decisions": return wrap(`<div class="decisions">${b.decisions.map((d, i) => `<div class="dec"><div><b>${e(d.text)}</b><small>Owner: ${e(d.owner)} · ${e(d.due)}</small></div><button class="secondary" data-dec="${i}">Send to owner</button></div>`).join("")}</div>`);
      case "calendar": return wrap(`<div class="cal">${b.calendar.map(c => `<div class="cal-row"><span class="cal-t">${e(c.time)}</span><div><b>${e(c.title)}</b><small>${e(c.prep)}</small></div></div>`).join("")}</div>`);
      case "tracking": {
        const items = [...pr.pinned.map(id => ({ t: "📌 Pinned", s: b.stories.find(x => x.id === id) })), ...pr.tracked.map(id => ({ t: "👁 Tracking", s: b.stories.find(x => x.id === id) }))].filter(x => x.s);
        return wrap(items.length ? `<ul class="track">${items.map(x => `<li><span class="pill">${x.t}</span> ${e(x.s.title)} <small class="muted">· you'll get an update when this changes</small></li>`).join("")}</ul>`
          : `<div class="empty">Nothing pinned or tracked yet. Use 📌 Pin or 👁 Track this on any story.</div>`);
      }
    }
    return "";
  }

  function story(s, pr, big) {
    const pri = EBI.PRIORITIES[s.priority], pinned = pr.pinned.includes(s.id), tracked = pr.tracked.includes(s.id);
    const deep = pr.detail === "deep", head = pr.detail === "headlines";
    return `<article class="story ${big ? "big" : ""}" id="${s.id}">
      <div class="st-tags"><span class="chip" style="--c:${pri.color}">${e(pri.label)}</span>${s.isNew ? '<span class="pill new">New today</span>' : '<span class="pill">No material change</span>'}
        <span class="pill conf-${s.confidence.toLowerCase()}" title="Confidence reflects how well the evidence supports the explanation">Confidence: ${s.confidence}</span></div>
      <h3>${e(s.title)}</h3><p class="st-sum">${e(s.summary)}</p>
      ${head ? "" : `<div class="st-grid ${big || deep ? "" : "nochart"}">
        <div class="st-text">
          <div class="st-block"><h5>What changed</h5><p>${e(s.whatChanged)}</p></div>
          <div class="st-block"><h5>Why it matters</h5><p>${e(s.whyItMatters)}</p></div>
          ${deep || big ? `<div class="st-block"><h5>What's driving it (evidence)</h5><ul>${s.drivers.map(d => `<li>${e(d.text)} <span class="ev">${e(d.evidence)}</span></li>`).join("")}</ul></div>
          <div class="st-block unknown"><h5>What we don't know yet</h5><p>${e(s.unknowns)}</p></div>` : ""}
        </div>
        ${big || deep ? `<div class="st-chart">${EBI.Charts.chart(s.chart)}</div>` : ""}
      </div>`}
      <div class="st-next">💡 <b>Suggested next question:</b> ${e(s.nextQuestion)}</div>
      ${head ? "" : `<div class="st-src">Sources: ${s.sources.map(e).join(" · ")} · Owner: ${e(s.owner)}</div>`}
      <div class="st-actions">
        <button class="primary small" data-ask="${e(s.nextQuestion)}">💬 Ask EBI</button>
        <button class="small ${tracked ? "on" : ""}" data-track="${s.id}">👁 ${tracked ? "Tracking" : "Track this"}</button>
        <button class="small ${pinned ? "on" : ""}" data-pin="${s.id}">📌 ${pinned ? "Pinned" : "Pin"}</button>
        <button class="small" data-flag="${s.id}">🚩 Flag for data team</button>
        <button class="small" data-sharestory="${s.id}">↗ Share</button>
        <button class="small" data-slides="${s.id}">📊 Make slides</button>
      </div></article>`;
  }

  function wire(el, p, b) {
    const pid = p.id, q = sel => el.querySelectorAll(sel);
    q("[data-b]").forEach(x => x.onclick = () => {
      const a = x.dataset.b;
      if (a === "customize") openCustomize(pid);
      if (a === "ask") EBI.UI.askDrawer(pid);
      if (a === "print") window.print();
      if (a === "share") shareModal(p, "today's brief");
    });
    q("[data-ask]").forEach(x => x.onclick = () => EBI.UI.askDrawer(pid, x.dataset.ask));
    q("[data-kpi]").forEach(x => x.onclick = () => EBI.UI.askDrawer(pid, `How is ${x.dataset.kpi} trending?`));
    q("[data-jump]").forEach(x => x.onclick = ev => { ev.preventDefault(); const t = el.querySelector("#" + x.dataset.jump); if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 1200); } });
    q("[data-track]").forEach(x => x.onclick = () => { EBI.Store.update(pid, pr => toggle(pr.tracked, x.dataset.track)); EBI.UI.toast("👁 Tracking updated. You'll get a Teams update when this story changes."); rerenderAll(); });
    q("[data-pin]").forEach(x => x.onclick = () => { EBI.Store.update(pid, pr => toggle(pr.pinned, x.dataset.pin)); EBI.UI.toast("📌 Pin updated. Pinned stories stay at the top of tomorrow's brief."); rerenderAll(); });
    q("[data-flag]").forEach(x => x.onclick = () => {
      const s = b.stories.find(z => z.id === x.dataset.flag);
      EBI.UI.modal(`<h3>🚩 Flag for the data team</h3><p>Send this story to the owning analytics team for a deeper look. They reply in this chat.</p>
        <label>Story</label><div class="ro">${e(s.title)}</div><label>Your question</label><textarea id="flagQ">${e(s.nextQuestion)}</textarea>
        <label>Route to</label><select><option>${e(s.owner)}'s analytics team</option><option>EBI central analytics</option></select>`,
        [{ label: "Send flag", primary: true, fn: () => EBI.UI.toast("🚩 Flag sent (simulated). Expected response: by end of day.") }]);
    });
    q("[data-sharestory]").forEach(x => shareBtn(x, p, b));
    q("[data-slides]").forEach(x => x.onclick = () => {
      const s = b.stories.find(z => z.id === x.dataset.slides);
      EBI.UI.modal(`<h3>📊 Draft slides</h3><p>EBI would draft a 3-slide summary from this approved story for your review:</p>
        <ol class="slides-prev"><li><b>${e(s.title)}</b><br><small>What changed · why it matters</small></li><li><b>Evidence & drivers</b><br><small>${e(s.chart.label)} chart, plus ${s.drivers.length} supported drivers</small></li><li><b>Decision & next question</b><br><small>${e(s.nextQuestion)}</small></li></ol>
        <p class="muted small">In production this runs through the Action & Workflow agent and creates a PowerPoint draft in your OneDrive.</p>`,
        [{ label: "Create draft (simulated)", primary: true, fn: () => EBI.UI.toast("📊 Slide draft created (simulated).") }]);
    });
    q("[data-dec]").forEach(x => x.onclick = () => {
      const d = b.decisions[+x.dataset.dec];
      EBI.UI.modal(`<h3>Send to owner for decision</h3><label>To</label><div class="ro">${e(d.owner)}</div><label>Message</label>
        <textarea>Please review: ${e(d.text)}. Evidence from today's EBI brief is attached. Needed by ${e(d.due)}.</textarea>
        <p class="muted small">Actions always need your approval. This would post to Teams with the evidence pack attached.</p>`,
        [{ label: "Approve & send (simulated)", primary: true, fn: () => EBI.UI.toast("✅ Sent to " + d.owner + " (simulated).") }]);
    });
    q("[data-fb]").forEach(x => x.onclick = () => EBI.UI.toast(x.dataset.fb === "up" ? "Thanks. Your feedback tunes tomorrow's ranking." : "Thanks. Tell EBI what was missing in the Ask panel."));
  }
  function shareBtn(x, p, b) { x.onclick = () => shareModal(p, b.stories.find(z => z.id === x.dataset.sharestory).title); }
  function shareModal(p, what) {
    EBI.UI.modal(`<h3>↗ Share</h3><p>Share <b>${e(what)}</b> with:</p>
      ${p.reports.map(r => `<label class="cb"><input type="checkbox" checked> ${e(r)}</label>`).join("")}
      <p class="muted small">Recipients only see metrics they're entitled to; restricted numbers are hidden for them.</p>`,
      [{ label: "Share in Teams (simulated)", primary: true, fn: () => EBI.UI.toast("↗ Shared in Teams (simulated).") }]);
  }
  const toggle = (arr, id) => { const i = arr.indexOf(id); i >= 0 ? arr.splice(i, 1) : arr.push(id); };

  /* --------------------------- Customize drawer --------------------------- */
  function openCustomize(pid) {
    const b = EBI.BRIEFS[pid];
    const topics = [...new Set(b.news.map(n => n.tag))];
    const body = () => {
      const pr = EBI.Store.prefs(pid);
      return `<p class="muted">Changes apply instantly and are saved for tomorrow's brief.</p>
      <h4>Sections & order</h4><ul class="sec-list">${pr.sections.map((s, i) => `<li><label class="cb"><input type="checkbox" data-sec="${s}" ${pr.hidden.includes(s) ? "" : "checked"}> ${EBI.Store.SECTION_LABELS[s]}</label>
        <span><button class="icon" data-up="${i}" ${i === 0 ? "disabled" : ""}>▲</button><button class="icon" data-down="${i}" ${i === pr.sections.length - 1 ? "disabled" : ""}>▼</button></span></li>`).join("")}</ul>
      <h4>Level of detail</h4><div class="seg">${[["headlines", "Headlines"], ["standard", "Standard"], ["deep", "Deep dive"]].map(([k, l]) => `<button data-detail="${k}" class="${pr.detail === k ? "active" : ""}">${l}</button>`).join("")}</div>
      <h4>KPI watchlist</h4>${b.kpis.map(k => `<label class="cb"><input type="checkbox" data-k="${k.id}" ${pr.kpis.includes(k.id) ? "checked" : ""}> ${EBI.esc(k.name)}</label>`).join("")}
      <h4>Outside-in topics</h4>${topics.map(t => `<label class="cb"><input type="checkbox" data-t="${EBI.esc(t)}" ${pr.topics.includes(t) ? "checked" : ""}> ${EBI.esc(t)}</label>`).join("")}
      <h4>Delivery</h4><div class="row"><label>Time <select data-time>${["06:00", "06:30", "07:00", "07:30", "08:00"].map(t => `<option ${pr.delivery.time === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
        <label>Channel <select data-ch>${["Teams", "Outlook", "Teams + Outlook"].map(c => `<option ${pr.delivery.channel === c ? "selected" : ""}>${c}</option>`).join("")}</select></label></div>
      <div class="drawer-foot"><button data-reset>Reset to ${EBI.PERSONAS.find(x => x.id === pid).role} default</button></div>`;
    };
    const d = EBI.UI.drawer("⚙ Customize your brief", body(), root => wireC(root));
    function wireC(root) {
      const upd = fn => { EBI.Store.update(pid, fn); root.innerHTML = body(); wireC(root); rerenderAll(); };
      root.querySelectorAll("[data-sec]").forEach(x => x.onchange = () => upd(pr => x.checked ? pr.hidden = pr.hidden.filter(h => h !== x.dataset.sec) : pr.hidden.push(x.dataset.sec)));
      root.querySelectorAll("[data-up]").forEach(x => x.onclick = () => upd(pr => { const i = +x.dataset.up; [pr.sections[i - 1], pr.sections[i]] = [pr.sections[i], pr.sections[i - 1]]; }));
      root.querySelectorAll("[data-down]").forEach(x => x.onclick = () => upd(pr => { const i = +x.dataset.down; [pr.sections[i + 1], pr.sections[i]] = [pr.sections[i], pr.sections[i + 1]]; }));
      root.querySelectorAll("[data-detail]").forEach(x => x.onclick = () => upd(pr => pr.detail = x.dataset.detail));
      root.querySelectorAll("[data-k]").forEach(x => x.onchange = () => upd(pr => toggle(pr.kpis, x.dataset.k)));
      root.querySelectorAll("[data-t]").forEach(x => x.onchange = () => upd(pr => toggle(pr.topics, x.dataset.t)));
      root.querySelector("[data-time]").onchange = ev => upd(pr => pr.delivery.time = ev.target.value);
      root.querySelector("[data-ch]").onchange = ev => upd(pr => pr.delivery.channel = ev.target.value);
      root.querySelector("[data-reset]").onclick = () => { EBI.Store.reset(pid); root.innerHTML = body(); wireC(root); rerenderAll(); EBI.UI.toast("Reset to role default."); };
    }
    return d;
  }
  return { render, openCustomize, rerenderAll };
})();
