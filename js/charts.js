/* Tiny dependency-free SVG charts: sparkline, line (with target), bar (with target). */
window.EBI = window.EBI || {};
EBI.Charts = (() => {
  const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  function sparkline(values, { w = 110, h = 30, color = "#DA291C" } = {}) {
    const min = Math.min(...values), max = Math.max(...values), r = (max - min) || 1;
    const pts = values.map((v, i) => [ (i / (values.length - 1)) * (w - 4) + 2, h - 3 - ((v - min) / r) * (h - 6) ]);
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const last = pts[pts.length - 1];
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${last[0]}" cy="${last[1]}" r="2.8" fill="${color}"/></svg>`;
  }
  function chart(c, { w = 560, h = 200, color = "#DA291C" } = {}) {
    if (!c) return "";
    const pad = { l: 44, r: 12, t: 14, b: 28 };
    const vals = c.values.concat(c.target != null ? [c.target] : []);
    let min = Math.min(...vals), max = Math.max(...vals);
    if (c.type === "bar") { min = Math.min(0, min); max = Math.max(0, max); }
    const span = (max - min) || 1; min -= span * 0.08; max += span * 0.08;
    const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
    const y = v => pad.t + ih - ((v - min) / (max - min)) * ih;
    const n = c.values.length;
    const x = i => pad.l + (c.type === "bar" ? (i + 0.5) * (iw / n) : (i / (n - 1)) * iw);
    let g = "";
    for (let k = 0; k <= 3; k++) {
      const v = min + (k / 3) * (max - min), yy = y(v);
      g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${yy}" y2="${yy}" class="grid"/><text x="${pad.l - 6}" y="${yy + 4}" class="axis" text-anchor="end">${fmt(v)}</text>`;
    }
    let body = "";
    if (c.type === "bar") {
      const bw = (iw / n) * 0.6;
      c.values.forEach((v, i) => {
        const y0 = y(Math.max(0, min) === 0 || min < 0 ? 0 : min), yv = y(v);
        const top = Math.min(y0, yv), hh = Math.abs(y0 - yv);
        const bad = c.target != null && ((v < 0) || false);
        body += `<rect x="${x(i) - bw / 2}" y="${top}" width="${bw}" height="${Math.max(hh, 1)}" rx="3" fill="${i === n - 1 ? color : color + "88"}"/>`;
        body += `<text x="${x(i)}" y="${top - 4}" class="val" text-anchor="middle">${fmt(v)}</text>`;
      });
    } else {
      const d = c.values.map((v, i) => (i ? "L" : "M") + x(i) + " " + y(v)).join(" ");
      const area = d + ` L ${x(n - 1)} ${pad.t + ih} L ${x(0)} ${pad.t + ih} Z`;
      body += `<path d="${area}" fill="${color}" opacity="0.08"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2.5"/>`;
      c.values.forEach((v, i) => body += `<circle cx="${x(i)}" cy="${y(v)}" r="${i === n - 1 ? 4.5 : 2.5}" fill="${color}"/>`);
      body += `<text x="${x(n - 1) - 6}" y="${y(c.values[n - 1]) - 9}" class="val" text-anchor="end">${fmt(c.values[n - 1])}${c.unit === "%" ? "%" : ""}</text>`;
    }
    if (c.target != null) {
      body += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y(c.target)}" y2="${y(c.target)}" class="target"/><text x="${w - pad.r}" y="${y(c.target) - 4}" class="target-l" text-anchor="end">Plan / target ${fmt(c.target)}</text>`;
    }
    const labels = c.labels.map((l, i) => `<text x="${x(i)}" y="${h - 8}" class="axis" text-anchor="middle">${esc(l)}</text>`).join("");
    return `<figure class="chart"><figcaption>${esc(c.label)}</figcaption><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(c.label)}">${g}${body}${labels}</svg></figure>`;
  }
  function fmt(v) { const a = Math.abs(v); return a >= 100 ? Math.round(v).toLocaleString() : a >= 10 ? v.toFixed(1).replace(/\.0$/, "") : v.toFixed(2).replace(/0$/, ""); }
  return { sparkline, chart };
})();
