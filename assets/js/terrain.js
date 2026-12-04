/*
 * Nassau Hall across Cannon Green, drawn cell by cell from its proportions (no image is used).
 * Once, when the scene comes into view, somebody walks along the path and stops at the cannon.
 */
(function () {
  "use strict";

  const canvas = document.getElementById("terrain");
  const ctx = canvas && canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;

  const GROUND = 91; // row on which the hall stands
  const FADE = 11; // rows over which the lawn dissolves into the page
  const PATH = 94; // row under the walker's feet
  const STOP = -9; // where the walk ends, in cells from the middle
  const FRAME = 1000 / 6; // ms, one step of one cell

  const root = document.documentElement;
  const band = canvas.parentNode;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let cell, cols, rows; // cell size in CSS px, grid size
  let tones; // tone index of every cell
  let inks; // page, five greys, accent
  let overlay = new Map(); // cells currently covered by the walker, with their ink
  let left; // steps still to walk
  let visible = false;
  let started = false;
  let timer, request;
  let due = 0; // time of the next frame

  // Ordered dithering: the 8x8 Bayer matrix, from the interleaved bits of i ^ j and j.
  const bayer = (i, j) => {
    let b = 0;
    for (let k = 0, p = i ^ j; k < 3; k++) b = (b << 2) | (((p >> k) & 1) << 1) | ((j >> k) & 1);
    return (b + 0.5) / 64;
  };

  // Repeatable pseudo-random numbers in [0, 1), so the trees are the same on every visit.
  const random = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // Tones run from 0 (page) to 5 (darkest ink by day, brightest by night).
  function shade() {
    tones = new Uint8Array(cols * rows);
    const mid = Math.floor(cols / 2);
    const set = (c, r, t) => {
      if (c >= 0 && c < cols && r >= 0 && r < rows) tones[r * cols + c] = Math.max(0, Math.min(5, Math.floor(t + bayer(c & 7, r & 7))));
    };

    // A bare winter tree: every limb bends a little and splits into two or three thinner ones.
    function tree(at, size, tone, seed) {
      const rnd = random(seed);
      const limb = (px, py, a, len, w) => {
        for (let k = 0; k < len; k++) {
          px += Math.cos(a);
          py -= Math.sin(a);
          a += (rnd() - 0.5) * 0.16;
          const thick = Math.max(1, Math.round(w * (1 - (0.35 * k) / len)));
          for (let d = 0; d < thick; d++) {
            const c = Math.round(px - thick / 2) + d;
            // Twigs may cross the roof, but not the windows: there they look like mistakes.
            if (Math.abs(c - mid) > 78 || py < GROUND - 29) set(c, Math.round(py), w < 1 ? tone - 0.7 : tone);
          }
        }
        if (len < 4) return;
        const n = rnd() < 0.35 ? 3 : 2;
        for (let k = 0; k < n; k++) limb(px, py, a + (k - (n - 1) / 2) * (0.75 + 0.3 * rnd()) + (Math.PI / 2 - a) * 0.12, len * (0.66 + 0.16 * rnd()), w * 0.62);
      };
      limb(mid + at, GROUND, Math.PI / 2, size * 0.27, size / 17);
    }

    // Distant trees, as haze on both sides, then bare ones standing in it.
    for (let c = 0; c < cols; c++) {
      const u = c - mid;
      const top = 17 + 5 * Math.sin(u * 0.071) + 3 * Math.sin(u * 0.173 + 1) + 1.5 * Math.sin(u * 0.41 + 2);
      for (let h = 0; h < top; h++) set(c, GROUND - 1 - h, 0.35 + 1.1 * (1 - h / top));
    }
    for (let k = 0; k < 9; k++) {
      tree(-(104 + 43 * k) + ((k * 17) % 13), 50 + ((k * 23) % 17), 2.1, 11 + k);
      tree(101 + 43 * k + ((k * 19) % 11), 48 + ((k * 29) % 19), 2.1, 41 + k);
    }

    hall((x, h, t) => set(mid + x, GROUND - 1 - h, t));

    tree(-97, 74, 3.9, 5);
    tree(90, 70, 3.9, 23);

    // Cannon Green: the path, the lawn, and the cannon buried in its round gravel bed.
    for (let r = GROUND; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const bed = ((c - mid) / 74) ** 2 + ((r - 101) / 4.2) ** 2 < 1;
        const t = r < PATH ? (r === GROUND ? 2.6 : 0.5) : bed ? 2.3 : 1.35;
        set(c, r, t * Math.min(1, (rows - r - 0.5) / FADE));
      }
    [0, 1, 1, 2].forEach((w, k) => {
      for (let d = -w; d <= w; d++) set(mid + d, 97 + k, 5);
    });
  }

  // Nassau Hall. x counts cells from the axis of the tower, h from the ground up.
  function hall(dot) {
    const box = (x0, x1, h0, h1, t) => {
      for (let h = h0; h <= h1; h++) for (let x = x0; x <= x1; x++) dot(x, h, typeof t === "function" ? t(x, h) : t);
    };
    const both = (x0, x1, h0, h1, t) => {
      box(x0, x1, h0, h1, t);
      box(-x1, -x0, h0, h1, t);
    };
    // Stone with patches of ivy.
    const ivy = (x, h) => 2 + 0.9 * Math.max(0, Math.sin(x * 0.37 + 1.3 * Math.sin(h * 0.21)) + 0.35 * Math.sin(h * 0.9 + x));
    const window = (x, h) => {
      box(x - 1, x + 2, h - 1, h + 4, 1);
      box(x, x + 1, h, h + 3, 5);
    };

    // Wings: hipped roof, cornice, three rows of nine windows on each side.
    for (let h = 29; h <= 34; h++) both(20, 79 - 3 * (h - 29), h, h, 2.8);
    both(20, 61, 35, 35, 4);
    both(22, 77, 0, 27, ivy);
    both(22, 79, 28, 28, 4.6);
    both(22, 77, 0, 1, 3);
    for (let k = 0; k < 9; k++)
      for (const h of [4, 12, 20]) {
        window(25 + 6 * k, h);
        window(-26 - 6 * k, h);
      }

    // Chimneys and the square base of the tower, behind the pediment.
    both(8, 11, 36, 46, 1.4);
    both(8, 11, 46, 46, 3.6);
    box(-6, 6, 38, 46, (x) => 1 + 0.12 * (x + 6));

    // Central block with its pediment.
    box(-22, 22, 0, 33, (x, h) => ivy(x, h) + 0.5);
    box(-22, 22, 0, 2, 2);
    both(22, 22, 0, 33, 4);
    for (let h = 33; h <= 44; h++) {
      const w = Math.round(24 - (h - 33) * 2.2);
      box(-w, w, h, h, 2.1);
      both(Math.max(0, w - 2), w, h, h, 4.6);
    }
    both(14, 24, 33, 33, 4.6);

    // The great arched window.
    for (let h = 7; h <= 31; h++) {
      const w = h <= 23 ? 8 : Math.round(Math.sqrt(Math.max(0, 72 - (h - 23) * (h - 23))));
      box(-w, w, h, h, 3.9);
      if (h < 31) box(1 - w, w - 1, h, h, 0.4);
    }
    box(-3, 3, 10, 21, (x, h) => (x === 0 || h % 4 === 1 ? 2 : 5));
    both(5, 6, 10, 19, 5);
    for (let h = 24; h <= 26; h++) box(h - 27, 27 - h, h, h, 3.6);

    // Belfry: columns, openings, clock and cornice.
    box(-5, 5, 47, 62, (x) => 0.5 + 0.13 * (x + 5));
    box(-6, 6, 47, 47, 3);
    box(-1, 1, 49, 54, 4.4);
    both(3, 3, 49, 55, 3.6);
    both(5, 5, 48, 61, 1.8);
    box(-2, 2, 56, 60, (x, h) => (Math.abs(x) + Math.abs(h - 58) < 4 ? 5 : 0.6));
    dot(0, 58, 0);
    dot(0, 59, 0);
    dot(1, 58, 0);
    box(-6, 6, 62, 62, 2);
    box(-7, 7, 63, 63, 3.8);
    box(-5, 5, 64, 65, 1.2);

    // Dome, lantern, cap, ball and weather vane.
    [5, 5, 5, 5, 4, 4, 3].forEach((w, k) => box(-w, w, 66 + k, 66 + k, (x) => 3.1 + 0.2 * x - (x === -2 ? 0.9 : 0)));
    box(-3, 3, 73, 73, 4.4);
    box(-2, 2, 74, 78, (x) => (x % 2 ? 0 : 4));
    box(-3, 3, 79, 79, 4.4);
    [2, 2, 1].forEach((w, k) => box(-w, w, 80 + k, 80 + k, (x) => 3.2 + 0.3 * x));
    box(0, 0, 83, 83, 4);
    box(-1, 1, 84, 85, 4.4);
    box(0, 0, 86, 89, 4);
  }

  function paintCell(i) {
    const c = i % cols;
    const r = (i - c) / cols;
    ctx.clearRect(c, r, 1, 1); // tone 0 is the page itself
    ctx.fillStyle = inks[tones[i]];
    if (tones[i]) ctx.fillRect(c, r, 1, 1);
    if (overlay.has(i)) {
      ctx.fillStyle = inks[overlay.get(i)];
      ctx.fillRect(c, r, 1, 1);
    }
  }

  // The walker: dark head and legs, accent coat. Only cells that changed are repainted.
  function paintWalker() {
    const next = new Map();
    const at = Math.floor(cols / 2) + STOP - left;
    const put = (x, h, ink) => next.set((PATH - h) * cols + at + x, ink);
    put(0, 6, 5);
    for (let h = 3; h < 6; h++) [0, 1].forEach((x) => put(x - (h === 5 ? x : 0), h, 6));
    const stride = left % 2;
    for (let h = 1; h < 3; h++) {
      put(stride && h === 1 ? -1 : 0, h, 5);
      put(stride && h === 1 ? 2 : 1, h, 5);
    }
    const old = overlay;
    overlay = next;
    old.forEach((ink, i) => next.has(i) || paintCell(i));
    next.forEach((ink, i) => old.get(i) === ink || paintCell(i));
  }

  function paint() {
    const style = getComputedStyle(root);
    const names = ["--global-bg-color", "--px-4", "--px-3", "--px-2", "--px-1", "--global-text-color-light", "--px-accent"];
    inks = names.map((name) => style.getPropertyValue(name).trim());
    shade();
    overlay = new Map();
    for (let i = 0; i < tones.length; i++) paintCell(i);
    paintWalker();
  }

  function measure() {
    const ratio = devicePixelRatio || 1;
    const box = band.getBoundingClientRect();
    if (!box.width || !box.height) return;
    // A cell is a whole number of device pixels, so all cells are equally large.
    const size = Math.round(parseFloat(getComputedStyle(band).getPropertyValue("--cell")) * ratio) / ratio;
    const w = Math.ceil(box.width / size - 0.01);
    const h = Math.floor(box.height / size + 0.01);
    if (size === cell && w === cols && h === rows) return;
    cell = size;
    cols = w;
    rows = h;
    // The walk starts near the left edge on a phone, and further in on a wide screen.
    const longest = Math.min(120, Math.floor(w / 2) + STOP - 4);
    left = left === undefined ? longest : Math.min(left, longest);
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w * size + "px";
    canvas.style.height = h * size + "px";
    paint();
  }

  function tick(now) {
    due = Math.max(due, now - 10) + FRAME;
    left--;
    paintWalker();
    run();
  }

  // Start, continue, pause or stop for good, depending on the state of the page.
  function run() {
    clearTimeout(timer);
    cancelAnimationFrame(request);
    if (!cols) return;
    if (still.matches && left) {
      left = 0;
      paintWalker();
    }
    if (!left || !visible || document.hidden) return;
    timer = setTimeout(() => (request = requestAnimationFrame(tick)), Math.max(0, due - performance.now() - 8));
  }

  let resizing;
  const resized = () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => (measure(), run()), 150);
  };

  measure();
  run();

  // Wait until the path is in view, then pause only when the whole scene has left.
  new IntersectionObserver(
    (entries) => {
      const { isIntersecting, boundingClientRect: box } = entries[entries.length - 1];
      visible = isIntersecting && (started || box.top + (box.height * (PATH + 1)) / rows <= innerHeight);
      started = started || visible;
      run();
    },
    { threshold: Array.from({ length: 41 }, (_, i) => i / 40) }
  ).observe(band);
  document.addEventListener("visibilitychange", run);
  new MutationObserver(() => cols && paint()).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  new ResizeObserver(resized).observe(band);
  addEventListener("resize", resized); // page zoom may change only the pixel ratio
  still.addEventListener("change", run);
})();
