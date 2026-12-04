/*
 * The front of Nassau Hall, drawn cell by cell from its proportions (no image is used).
 * Once, when the scene comes into view, somebody cycles in from the left and stops by the walk.
 */
(function () {
  "use strict";

  const canvas = document.getElementById("terrain");
  const ctx = canvas && canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;

  const GROUND = 182; // row on which the hall stands
  const FADE = 20; // rows over which the lawn dissolves into the page
  const PATH = 207; // row under the bicycle's wheels
  const STOP = -62; // where the ride ends, in cells from the middle
  const FRAME = 55; // ms, one step of one cell

  // A bronze tiger lying beside the steps, its head next to them. Digits are tones.
  const TIGER =
    ".5...5........ .55555........ 5553555....... 5515155....... 55555555...... .532355553.55. .5222553553555 ..555535535535 .5555535535535 55355553555555 55255255555555".split(" ");

  const root = document.documentElement;
  const band = canvas.parentNode;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let cell, cols, rows; // cell size in CSS px, grid size
  let tones; // tone index of every cell
  let inks; // page, five greys, accent
  let overlay = new Map(); // cells currently covered by the cyclist, with their ink
  let left; // steps still to ride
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

  // A fixed random number in [0, 1) for every cell, for the grain of stone, ivy and grass.
  const noise = (x, y) => {
    const v = Math.sin(x * 12.99 + y * 78.23) * 43758.55;
    return v - Math.floor(v);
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
            if (Math.abs(c - mid) > 157 || py < GROUND - 62) set(c, Math.round(py), w < 1 ? tone - 0.7 : tone);
          }
        }
        if (len < 5) return;
        const n = rnd() < 0.2 ? 3 : 2;
        for (let k = 0; k < n; k++) limb(px, py, a + (k - (n - 1) / 2) * (0.75 + 0.3 * rnd()) + (Math.PI / 2 - a) * 0.12, len * (0.66 + 0.16 * rnd()), w * 0.62);
      };
      limb(mid + at, GROUND, Math.PI / 2, size * 0.27, size / 17);
    }

    // Distant trees, as haze on both sides, then bare ones standing in it.
    for (let c = 0; c < cols; c++) {
      const u = (c - mid) / 2;
      const top = 34 + 10 * Math.sin(u * 0.071) + 6 * Math.sin(u * 0.173 + 1) + 3 * Math.sin(u * 0.41 + 2);
      for (let h = 0; h < top; h++) set(c, GROUND - 1 - h, 0.3 + 1.1 * (1 - h / top));
    }
    for (let k = 0; k < 9; k++) {
      tree(-(208 + 86 * k) + ((k * 34) % 26), 100 + ((k * 46) % 34), 2.1, 11 + k);
      tree(202 + 86 * k + ((k * 38) % 22), 96 + ((k * 58) % 38), 2.1, 41 + k);
    }

    hall((x, h, t) => set(mid + x, GROUND - 1 - h, t));

    tree(-206, 160, 3.9, 21);
    tree(204, 150, 3.9, 23);

    // The drive along the front, the lawn, the cross path, and the walk that leads to the door.
    for (let r = GROUND; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const d = Math.abs(c - mid) - 12 - (r - GROUND) * 0.9;
        const path = r >= PATH - 3 && r <= PATH + 2;
        let t = 1.4 + (noise(c - mid, r) > 0.86 ? 0.8 : 0);
        if (r < GROUND + 5 || path || d < 0) t = 0.35;
        if (r === GROUND) t = 3;
        else if (r > GROUND + 4 && !path && d >= 0 && d < 1) t = 3;
        else if (d < 0 && r > GROUND + 4 && (r - GROUND) % 6 === 0) t = 1;
        set(c, r, t * Math.min(1, (rows - r - 0.5) / FADE));
      }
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
    // Coursed stone, and ivy that climbs between the windows.
    const stone = (x, h) => (h % 3 === 0 || noise(Math.floor((x + 2 * (h % 2)) / 5), Math.floor(h / 3)) > 0.82 ? 2 : 1.5);
    const wing = (x, h) => {
      const u = (Math.abs(x) - 41) / 11.6;
      const gap = Math.abs(u - Math.floor(u) - 0.5); // 0 midway between two windows
      const reach = 0.22 + 0.09 * Math.sin(h * 0.33 + x * 0.4) + (Math.abs(h - 27) < 3 || Math.abs(h - 42) < 2 ? 0.3 : 0);
      const top = 50 + 9 * Math.sin(Math.floor(u) * 2.4 + (x < 0 ? 1 : 3));
      return gap < reach && h < top ? 2.5 + 1.1 * noise(x, h) : stone(x, h);
    };
    // A sash window: pale frame and glazing bars, dark panes, a stone lintel and sill.
    const sash = (x, h, tall) => {
      box(x - 4, x + 4, h + tall + 1, h + tall + 1, 2.6);
      box(x - 3, x + 3, h - 1, h + tall, 0.5);
      box(x - 2, x + 2, h, h + tall - 1, (a, b) => (a === x || (b - h) % 3 === 2 ? 1 : 5));
      box(x - 4, x + 4, h - 2, h - 2, 3.4);
    };
    const bay = (x) => {
      box(x - 2, x + 2, 2, 5, (a) => (a === x ? 1 : 4.4));
      if (Math.abs(x) === 16) sash(x, 20, 5); // the tigers hide the lower part of these two
      else sash(x, 14, 11);
      sash(x, 31, 8);
      sash(x, 46, 8);
    };
    // Half the width of a round arch of radius r at height h above its springing.
    const arc = (r, h) => (h <= 0 ? r : Math.round(Math.sqrt(Math.max(0, (r + 0.4) * (r + 0.4) - h * h))));

    // Wings: hipped slate roof, deep cornice, ten bays on each side.
    for (let h = 60; h <= 69; h++) both(30, 157 - 4 * (h - 60), h, h, h % 2 ? 3 : 2.5);
    both(30, 119, 70, 70, 4);
    both(38, 153, 0, 55, wing);
    both(38, 153, 8, 8, 3);
    both(38, 154, 56, 57, 3.6);
    both(38, 157, 58, 59, 4.8);
    both(153, 153, 0, 55, 3);
    for (let k = 0; k < 10; k++) [1, -1].forEach((side) => bay(side * Math.round(41.5 + 11.6 * k)));

    // Chimneys, and the stepped base of the tower, behind the pediment.
    both(25, 31, 66, 86, (x) => (x % 4 ? 1.2 : 1.7));
    both(24, 32, 85, 86, 3.8);
    for (let h = 70; h <= 96; h++) {
      const w = 17 - Math.floor((h - 70) / 5);
      box(-w, w, h, h, (x) => (h % 5 === 4 ? 3 : 0.7 + (x + w) * 0.055));
    }

    // The projecting centre and its pediment.
    box(-38, 38, 0, 59, stone);
    both(38, 38, 0, 59, 4);
    both(11, 37, 8, 8, 3);
    for (let h = 58; h <= 78; h++) {
      const w = Math.round((79 - h) * 2.1);
      box(-w, w, h, h, stone);
      both(Math.max(0, w - 8), w, h, h, (x) => (w - Math.abs(x) < 5 ? 4.8 : 3.4));
    }
    both(20, 43, 57, 59, (x, h) => (h === 57 ? 3.6 : 4.8));
    [16, 28].forEach((x) => (bay(x), bay(-x)));

    // The tall arched window over its balcony.
    for (let h = 47; h <= 70; h++) {
      const w = arc(9, h - 61);
      box(-w, w, h, h, (x) => ((h < 62 ? h % 3 : Math.floor(Math.atan2(h - 61, x) * 4.5) % 2) ? 0.8 : 2.2));
      const v = arc(4, h - 61);
      if (h < 66) box(-v, v, h, h, (x) => (Math.abs(x) === v || x % 2 || h % 4 === 2 ? (Math.abs(x) === v ? 0.4 : 5) : 1.6));
    }
    box(-9, 9, 42, 47, (x, h) => (h === 47 || h === 42 ? 3.6 : Math.abs(x) > 6 ? 1 : x % 2 ? 0.6 : 4.4));
    box(-10, 10, 41, 41, 4.6);
    [-8, 0, 8].forEach((x) => box(x - 1, x + 1, 38, 40, 2.8));

    // The doorway: banded stone arch, fanlight, double door, lamps.
    for (let h = 8; h <= 38; h++) {
      const w = arc(9, h - 29);
      box(-w, w, h, h, (x) => ((h < 30 ? h % 4 : Math.floor(Math.atan2(h - 29, x) * 4.5) % 2) ? 0.8 : 2.4));
      const v = arc(5, h - 29);
      if (h < 35) box(-v, v, h, h, (x) => (Math.abs(x) === v ? 3.4 : h === 29 ? 0.6 : h > 29 ? (x % 2 ? 5 : 2) : x === 0 ? 5 : (h - 9) % 7 === 0 || Math.abs(x) === 4 ? 4 : 3));
    }
    both(11, 12, 22, 25, 5);

    // Steps between two plinths, and the tigers on them.
    box(-10, 10, 0, 7, (x, h) => (h % 2 ? 0.6 : 3));
    both(11, 24, 0, 5, (x, h) => (h === 5 ? 4 : 3));
    TIGER.forEach((line, k) => [...line].forEach((t, d) => t !== "." && both(11 + d, 11 + d, 16 - k, 16 - k, +t)));

    // Belfry: columns, openings, clock, entablature.
    box(-11, 11, 97, 122, (x) => 0.5 + 0.06 * (x + 11));
    box(-12, 12, 97, 97, 3.8);
    box(-2, 2, 100, 112, (x, h) => (h === 112 && Math.abs(x) > 1 ? 1 : h < 104 && Math.abs(x) < 2 ? 5 : 3.8));
    both(6, 8, 100, 114, (x, h) => (h === 114 && Math.abs(x) !== 7 ? 1 : 3.8));
    both(4, 4, 98, 121, 2);
    both(10, 11, 98, 121, (x) => (x > 0 ? 2.6 : 1.6));
    box(-12, 12, 122, 122, 2.6);
    for (let h = -5; h <= 5; h++)
      for (let x = -5; x <= 5; x++) {
        const d = Math.hypot(x, h);
        if (d < 5.4) dot(x, 117 + h, d > 4.3 ? 0.4 : 5);
      }
    [0, 1, 2].forEach((k) => dot(0, 117 + k, 0));
    [1, 2].forEach((k) => dot(k, 117 - k, 0));
    box(-12, 12, 123, 126, (x) => 0.7 + 0.06 * (x + 12));
    box(-13, 13, 127, 127, (x) => (x % 2 ? 3.6 : 1));
    box(-14, 14, 128, 129, 4.2);
    box(-11, 11, 130, 132, (x) => 0.7 + 0.06 * (x + 11));

    // Copper dome with its ribs, lantern, cap, ball and arrow vane.
    for (let h = 133; h <= 145; h++) {
      const w = Math.round(5 + 6 * Math.sqrt(1 - ((h - 133) / 13) ** 2));
      box(-w, w, h, h, (x) => (Math.abs(x) === Math.round(w * 0.45) ? 4.8 : 3 + (1.2 * x) / w - (x === -2 ? 0.8 : 0)));
    }
    box(-6, 6, 146, 146, 4.8);
    box(-5, 5, 147, 156, (x, h) => (Math.abs(x) === 5 || Math.abs(x) === 2 || h > 154 ? 4 : 0));
    box(-6, 6, 157, 158, 4.8);
    [5, 5, 4, 4, 3, 2, 1].forEach((w, k) => box(-w, w, 159 + k, 159 + k, (x) => 3.2 + 0.16 * x));
    box(-1, 1, 166, 167, 4);
    [1, 2, 2, 1].forEach((w, k) => box(-w, w, 168 + k, 168 + k, 4.6));
    box(0, 0, 172, 179, 4);
    box(-5, 5, 175, 175, 4.4);
    both(4, 4, 174, 176, 4.4);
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

  // The cyclist: accent jacket, the rest in greys. Only cells that changed are repainted.
  function paintRider() {
    const next = new Map();
    const at = Math.floor(cols / 2) + STOP - left;
    const put = (x, h, ink) => {
      const c = at + Math.round(x);
      if (c >= 0 && c < cols) next.set((PATH - Math.round(h)) * cols + c, ink);
    };
    const line = (x0, h0, x1, h1, ink, w = 1) => {
      const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(h1 - h0), 1));
      for (let k = 0; k <= n; k++) for (let d = 0; d < w; d++) put(x0 + ((x1 - x0) * k) / n + d, h0 + ((h1 - h0) * k) / n, ink);
    };
    const turn = left / 3.5; // clockwise as the bicycle rolls to the right
    const leg = (a, ink) => {
      const x = left || ink === 3 ? 8 + 2 * Math.cos(a) : 10;
      const h = left || ink === 3 ? 4 + 2 * Math.sin(a) : 0; // at the end, one foot on the ground
      const knee = [(7 + x) / 2 + 2.4, (11 + h) / 2 + 0.6];
      line(7, 11, ...knee, ink, 2);
      line(...knee, x, h, ink);
      put(x + 1, h, ink);
    };
    leg(Math.PI + turn / 2, 3);
    for (const hub of [3, 15]) {
      for (let a = 0; a < 24; a++) put(hub + 3.3 * Math.cos((a * Math.PI) / 12), 3.5 + 3.3 * Math.sin((a * Math.PI) / 12), 5);
      for (const k of [1, 2]) put(hub + k * Math.cos(turn), 3.5 + k * Math.sin(turn), 3);
      put(hub, 3.5, 5);
    }
    line(3, 4, 8, 4, 4);
    line(3, 4, 7, 9, 4);
    line(8, 4, 7, 10, 4);
    line(8, 4, 13, 9, 4);
    line(7, 9, 13, 9, 4);
    line(15, 4, 13, 11, 4);
    line(13, 11, 15, 11, 5);
    line(5, 10, 8, 10, 5);
    leg(turn / 2, 5);
    line(6, 11, 9, 16, 6, 3);
    line(10, 15, 14, 12, 6, 1);
    line(10, 17, 11, 17, 4);
    line(10, 18, 12, 18, 4);
    line(9, 19, 12, 19, 5);
    line(10, 20, 12, 20, 5);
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
    paintRider();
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
    // The ride starts outside the left edge, or further in on a very wide screen.
    const longest = Math.min(420, Math.floor(w / 2) + STOP + 20);
    left = left === undefined ? longest : Math.min(left, longest);
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w * size + "px";
    canvas.style.height = h * size + "px";
    paint();
  }

  function tick(now) {
    due = Math.max(due, now - 10) + FRAME + 12 * Math.max(0, 10 - left);
    left--;
    paintRider();
    run();
  }

  // Start, continue, pause or stop for good, depending on the state of the page.
  function run() {
    clearTimeout(timer);
    cancelAnimationFrame(request);
    if (!cols) return;
    if (still.matches && left) {
      left = 0;
      paintRider();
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
