/* Shared script for gallery pages written in Markdown (layout: gallery-page).
   Loaded in <head>, so figure scripts in _models/<slug>/ can call window.GP while the page is parsed. */
(function () {
  const $ = (id) => document.getElementById(id);

  /* number format for tick labels */
  const fmt = (v) => {
    const a = Math.abs(v);
    if (a === 0) return "0";
    if (a >= 100) return v.toFixed(0);
    if (a >= 10) return (+v.toFixed(1)).toString();
    return (+v.toFixed(2)).toString();
  };

  /* about n nice ticks between a and b */
  function ticks(a, b, n) {
    const s = (b - a) / n,
      p = 10 ** Math.floor(Math.log10(s)),
      m = s / p,
      st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p,
      o = [];
    for (let v = Math.ceil(a / st) * st; v <= b + st * 1e-9; v += st) o.push(+v.toFixed(10));
    return o;
  }

  /* f sampled on xr as an SVG path with class c; gaps where f is not finite */
  function curve(f, xr, X, Y, c, n = 240) {
    let d = "",
      pen = false;
    for (let i = 0; i <= n; i++) {
      const v = xr[0] + ((xr[1] - xr[0]) * i) / n,
        y = f(v);
      if (!isFinite(y)) {
        pen = false;
        continue;
      }
      d += (pen ? "L" : "M") + X(v).toFixed(1) + " " + Y(y).toFixed(1);
      pen = true;
    }
    return `<path class="${c}" d="${d}"/>`;
  }

  /* frame(svg id, {x:[min,max], y:[min,max], xt:[x ticks], yt:[y ticks], xl:'x label', L:left margin, fx/fy:tick formatters}, body)
     body(X,Y,box) returns {lines: clipped to the plot area, top: drawn on top, unclipped} */
  function frame(id, o, body) {
    const s = $(id),
      W = s.clientWidth,
      H = s.clientHeight;
    if (!W || !H) return;
    const L = o.L || 44,
      Rt = 12,
      T = 20,
      B = 38,
      w = W - L - Rt,
      h = H - T - B;
    const X = (v) => L + ((v - o.x[0]) / (o.x[1] - o.x[0])) * w,
      Y = (v) => T + ((o.y[1] - v) / (o.y[1] - o.y[0])) * h;
    let g = `<defs><clipPath id="${id}c"><rect x="${L}" y="${T - 2}" width="${w}" height="${h + 4}"/></clipPath></defs>`;
    g += o.yt
      .map(
        (v) =>
          `<line class="${Math.abs(v) < 1e-12 ? "zero" : "grid"}" x1="${L}" x2="${L + w}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${(o.fy || fmt)(v)}</text>`,
      )
      .join("");
    g += `<line class="zero" x1="${L}" x2="${L + w}" y1="${T + h}" y2="${T + h}"/>`;
    g += o.xt
      .map(
        (v) =>
          `<line class="tick" x1="${X(v)}" x2="${X(v)}" y1="${T + h}" y2="${T + h + 4}"/><text x="${X(v)}" y="${T + h + 17}" text-anchor="middle">${(o.fx || fmt)(v)}</text>`,
      )
      .join("");
    g += `<text class="lbl" x="${L + w}" y="${H - 3}" text-anchor="end">${o.xl}</text>`;
    const b = body(X, Y, { L, T, w, h });
    s.innerHTML = g + `<g clip-path="url(#${id}c)">${b.lines || ""}</g>${b.top || ""}`;
  }

  /* subscript in SVG text: sub('c','vib',' / R') */
  const sub = (a, b, c = "") => `${a}<tspan dy="3" style="font-size:10px">${b}</tspan><tspan dy="-3">${c}</tspan>`;

  /* call draw() now and whenever one of the elements changes size */
  function redraw(draw, ids) {
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    });
    for (const id of ids) ro.observe($(id));
    draw();
  }

  /* outline: number and link every h2 and h3, matching the CSS counters. Called at the end of <body>. */
  function outline() {
    const ol = $("toc");
    if (!ol) return;
    let cur = null,
      i = 0,
      j = 0;
    for (const h of document.querySelectorAll("main h2, main h3, .lab h2, section.band h2")) {
      const li = document.createElement("li"),
        a = document.createElement("a"),
        n = document.createElement("span"),
        t = document.createElement("span");
      n.className = "num";
      t.innerHTML = h.innerHTML;
      if (h.tagName === "H2") {
        i++;
        j = 0;
        h.id = "s" + i;
        n.textContent = i + ".";
        a.href = "#s" + i;
        a.append(n, t);
        li.append(a);
        cur = document.createElement("ol");
        li.append(cur);
        ol.append(li);
      } else {
        j++;
        h.id = "s" + i + "-" + j;
        n.textContent = i + "." + j;
        a.href = "#" + h.id;
        a.append(n, t);
        li.append(a);
        (cur || ol).append(li);
      }
    }
    for (const o of ol.querySelectorAll("ol")) if (!o.children.length) o.remove();
    if (!ol.children.length) ol.closest(".toc").remove();
  }

  /* stop SMIL animations in figures when the reader prefers reduced motion; time 0 is the rest pose */
  function reducedMotion() {
    const m = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!m) return;
    const apply = () =>
      document.querySelectorAll("figure svg").forEach((s) => {
        if (!s.pauseAnimations) return;
        if (m.matches) {
          s.pauseAnimations();
          s.setCurrentTime(0);
        } else s.unpauseAnimations();
      });
    apply();
    if (m.addEventListener) m.addEventListener("change", apply);
  }

  /* local preview only: keep the scroll position across livereload, so the preview stays on the passage being edited */
  function keepScroll() {
    if (!document.documentElement.hasAttribute("data-dev")) return;
    const key = "gp-scroll:" + location.pathname;
    addEventListener("beforeunload", () => sessionStorage.setItem(key, String(scrollY)));
    const y = +sessionStorage.getItem(key);
    if (!y) return;
    const go = () => scrollTo(0, y);
    go();
    /* MathJax loads deferred and typesets after load, which changes the page height */
    addEventListener("load", () => {
      go();
      if (window.MathJax && MathJax.startup && MathJax.startup.promise) MathJax.startup.promise.then(go);
    });
  }

  window.GP = { $, fmt, ticks, curve, frame, sub, redraw };
  window.GPpage = { outline, reducedMotion, keepScroll };
})();
