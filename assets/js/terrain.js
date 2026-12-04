/*
 * The hills at the foot of the home page are the graph of an objective function,
 *
 *   f(x, y) = 1.5 (x - 0.66)^2 + 0.07 cos 2pi(2.5x + 0.85 + 0.9y)
 *                              + 0.02 cos 2pi(6x + 0.3 - 1.7y),
 *
 * cut at five values of y. The front ridge is y = 0, and x runs from 0 to 1 across
 * the page. The marker minimises f(x, 0) by gradient descent with momentum:
 *
 *   v <- 0.96 v - 0.0004 f'(x),   x <- x + v,   from x = 0.06 at rest.
 *
 * It rolls through the local minimum near 0.36, overshoots, and settles at the
 * global one, 0.683. With momentum 0.9 it would stay at 0.36.
 */
(function () {
  "use strict";

  const canvas = document.getElementById("terrain");
  const ctx = canvas && canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;

  const TAU = 2 * Math.PI;
  const f = (x, y) =>
    1.5 * (x - 0.66) * (x - 0.66) + 0.07 * Math.cos(TAU * (2.5 * x + 0.85 + 0.9 * y)) + 0.02 * Math.cos(TAU * (6 * x + 0.3 - 1.7 * y));
  // df/dx: the slope of a ridge, and the gradient used by the optimizer.
  const fx = (x, y) =>
    3 * (x - 0.66) - 0.175 * TAU * Math.sin(TAU * (2.5 * x + 0.85 + 0.9 * y)) - 0.12 * TAU * Math.sin(TAU * (6 * x + 0.3 - 1.7 * y));

  // Drawn height: log(1 + 6 (f + 0.1)), scaled to about [0, 1]. The log is increasing, so
  // downhill stays downhill; it only keeps the parabola on the left from becoming a wall.
  const height = (x, y) => Math.log(1 + 6 * (f(x, y) + 0.1)) / 1.8;

  // Back to front: slice y, base height and relief (as parts of the band), tone at the ridge
  // and in the haze at its foot (0 = page, 4 = nearest grey).
  const LAYERS = [
    [0.6, 0.68, 0.26, 1.5, 0.85],
    [0.45, 0.56, 0.29, 2.0, 0.95],
    [0.3, 0.435, 0.32, 2.6, 1.1],
    [0.15, 0.305, 0.35, 3.2, 1.25],
    [0, 0.16, 0.38, 3.75, 1.2],
  ];
  const FADE = 12; // rows over which the ground dissolves into the page
  const FRAME = 1000 / 12; // ms
  const FRAMES = 300; // 25 s, one optimizer step per frame; the last part is too small to see
  const TRAIL = 24; // frames

  const root = document.documentElement;
  const band = canvas.parentNode;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let cell, cols, rows, width; // cell size in CSS px, grid size, exact width in cells
  let tones, ridge; // tone index of every cell, top row of the front hill per column
  let inks; // page, farthest to nearest grey, accent
  let overlay = new Map(); // cells currently covered by the marker and its trail
  let x = 0.06;
  let v = 0;
  let frame = 0;
  let past = [x]; // positions at the last frames, newest first
  let visible = false;
  let timer, request;
  let due = 0; // time of the next frame

  // Ordered dithering: the 8x8 Bayer matrix, from the interleaved bits of i ^ j and j.
  const bayer = (i, j) => {
    let b = 0;
    for (let k = 0, p = i ^ j; k < 3; k++) b = (b << 2) | (((p >> k) & 1) << 1) | ((j >> k) & 1);
    return (b + 0.5) / 64;
  };

  function shade(light) {
    tones = new Uint8Array(cols * rows);
    ridge = new Int16Array(cols);
    for (let c = 0; c < cols; c++) {
      const u = (c + 0.5) / width;
      const tops = LAYERS.map((l) => Math.round(rows * (1 - l[1] - l[2] * height(u, l[0]))));
      ridge[c] = tops[4];
      let j = -1;
      for (let r = 0; r < rows; r++) {
        for (let k = 4; k > j; k--) if (r >= tops[k]) j = k;
        if (j < 0) continue;
        // Between two ridges lies the surface between their slices: s goes from 0 at this
        // ridge to 1 at the next one, and the slope is taken at the y in between.
        const [y, , , crest, foot] = LAYERS[j];
        const s = (r - tops[j]) / ((j < 4 ? tops[j + 1] : rows) - tops[j]);
        const slope = fx(u, y - (j < 4 ? 0.15 : 0.45) * s);
        let t = crest + (foot - crest) * s;
        t -= light * 0.45 * Math.max(-1, Math.min(1, slope));
        t = Math.max(0.7, Math.min(4, t)) * Math.min(1, (rows - r - 0.5) / FADE);
        tones[r * cols + c] = Math.floor(t + bayer(c & 7, r & 7));
      }
    }
  }

  function paintCell(i) {
    const c = i % cols;
    const r = (i - c) / cols;
    ctx.clearRect(c, r, 1, 1); // tone 0 is the page itself
    ctx.fillStyle = inks[tones[i]];
    if (tones[i]) ctx.fillRect(c, r, 1, 1);
    if (overlay.has(i)) {
      ctx.globalAlpha = overlay.get(i);
      ctx.fillStyle = inks[5];
      ctx.fillRect(c, r, 1, 1);
      ctx.globalAlpha = 1;
    }
  }

  // Marker and trail, as a map from cell to opacity. Only cells that changed are repainted.
  function paintMarker() {
    const next = new Map();
    const column = (p) => Math.floor(p * width);
    for (let k = past.length - 1; k > 0; k--) {
      if (Math.abs(past[k] - past[k - 1]) * width < 0.5) continue; // too slow to leave a trail
      const a = column(past[k]);
      const b = column(past[k - 1]);
      const tint = Math.ceil(4 * (1 - k / (TRAIL + 1))) / 7;
      for (let c = Math.min(a, b); c <= Math.max(a, b); c++) next.set(ridge[c] * cols + c, tint);
    }
    const c = Math.round(x * width) - 1;
    const r = Math.min(ridge[c], ridge[c + 1]);
    for (let i = 0; i < 4; i++) next.set((r - 1 - (i >> 1)) * cols + c + (i & 1), 1);

    const old = overlay;
    overlay = next;
    old.forEach((a, i) => next.has(i) || paintCell(i));
    next.forEach((a, i) => old.get(i) === a || paintCell(i));
  }

  function paint() {
    const style = getComputedStyle(root);
    const names = ["--global-bg-color", "--px-4", "--px-3", "--px-2", "--px-1", "--px-accent"];
    inks = names.map((name) => style.getPropertyValue(name).trim());
    // Light comes from the left. On a dark page the greys run the other way round.
    const green = (ink) => ((ctx.fillStyle = ink), parseInt(ctx.fillStyle.slice(3, 5), 16));
    shade(green(inks[0]) > green(inks[4]) ? 1 : -1);
    overlay = new Map();
    for (let i = 0; i < tones.length; i++) paintCell(i);
    paintMarker();
  }

  function measure() {
    const ratio = devicePixelRatio || 1;
    const box = band.getBoundingClientRect();
    if (!box.width || !box.height) return;
    // A cell is a whole number of device pixels, so all cells are equally large.
    const size = Math.round((innerWidth < 768 ? 3 : 4) * ratio) / ratio;
    const w = Math.ceil(box.width / size - 0.01);
    const h = Math.floor(box.height / size + 0.01);
    if (size === cell && w === cols && h === rows) return;
    cell = size;
    cols = w;
    rows = h;
    width = box.width / size;
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w * size + "px";
    canvas.style.height = h * size + "px";
    paint();
  }

  function advance() {
    v = 0.96 * v - 0.0004 * fx(x, 0);
    x += v;
    past.unshift(x);
    past.length = Math.min(past.length, TRAIL + 1);
    frame++;
  }

  function tick(now) {
    due = Math.max(due, now - 10) + FRAME;
    advance();
    paintMarker();
    run();
  }

  // Start, continue, pause or stop for good, depending on the state of the page.
  function run() {
    clearTimeout(timer);
    cancelAnimationFrame(request);
    if (still.matches && frame < FRAMES) {
      while (frame < FRAMES) advance();
      if (cols) paintMarker();
    }
    if (frame >= FRAMES || !visible || document.hidden || !cols) return;
    timer = setTimeout(() => (request = requestAnimationFrame(tick)), Math.max(0, due - performance.now() - 8));
  }

  let resizing;
  const resized = () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => (measure(), run()), 150);
  };

  measure();
  run();

  // Wait until a good part of the band is in view, then pause only when all of it has left.
  new IntersectionObserver(
    (entries) => {
      const ratio = entries[entries.length - 1].intersectionRatio;
      visible = ratio > (visible || frame ? 0 : 0.4);
      run();
    },
    { threshold: [0, 0.01, 0.41] }
  ).observe(band);
  document.addEventListener("visibilitychange", run);
  new MutationObserver(() => cols && paint()).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  new ResizeObserver(resized).observe(band);
  addEventListener("resize", resized); // page zoom may change only the pixel ratio
  still.addEventListener("change", run);
})();
