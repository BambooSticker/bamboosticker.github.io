/*
 * The front of Nassau Hall in winter, drawn cell by cell from its proportions (no image is used).
 * The tower clock tells the time in Princeton. While the scene is in view snow falls, and once somebody cycles in and stops by the walk.
 */
(function () {
  "use strict";

  const canvas = document.getElementById("terrain");
  const ctx = canvas && canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;

  const ROWS = 226; // height of the scene
  const SHARE = 0.42; // of the window's height that the scene should take, roughly
  const LARGEST = 2; // CSS px, the largest cell: on a tall screen the scene stops growing here
  const GROUND = 182; // row on which the hall stands
  const FADE = 20; // rows over which the lawn dissolves into the page
  const CLOCK = 116; // height of the clock's centre above the ground
  const PATH = 207; // row under the bicycle's wheels
  const STOP = -62; // where the ride ends, in cells from the middle
  const FRAME = 55; // ms between two frames; the bicycle moves one cell in each

  // A bronze tiger lying beside the steps, its head next to them. Digits are tones.
  const TIGER =
    ".5...5........ .55555........ 5553555....... 5515155....... 55555555...... .532355553.55. .5222553553555 ..555535535535 .5555535535535 55355553555555 55255255555555".split(" ");

  const root = document.documentElement;
  const band = canvas.parentNode;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  let cell, cols, rows; // cell size in CSS px, grid size
  let tones; // tone index of every cell
  let inks; // page, five greys, accent, snow, snow in shade, near and far flakes, flakes in front of things
  let overlay = new Map(); // cells currently covered by the cyclist or a flake, with their ink
  let flakes = [];
  let beat = 0; // frames shown so far
  let left; // steps still to ride
  let visible = false;
  let started = false;
  let timer, request, minutes;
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

    // Snow: v runs from 0 (all in shade) to 1 (all bright).
    const snow = (c, r, v) => {
      if (c >= 0 && c < cols && r >= 0 && r < rows) tones[r * cols + c] = v > bayer(c & 7, r & 7) ? 7 : 8;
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
          // Snow lies on the thicker limbs wherever they are not too steep.
          if (tone > 3 && w > 1.4 && Math.abs(Math.cos(a)) > 0.45) snow(Math.round(px), Math.round(py) - 1, 1);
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

    hall(
      (x, h, t) => set(mid + x, GROUND - 1 - h, t),
      (x, h, v) => snow(mid + x, GROUND - 1 - h, v)
    );

    tree(-206, 160, 3.9, 21);
    tree(204, 150, 3.9, 23);

    // Snow on the lawn, heaped up along the drive, the cross path and the walk, which are cleared.
    const lump = (x, y) => Math.sin(x * 0.31 + 2 * Math.sin(y * 0.4)) + Math.sin(x * 0.83 + y * 1.1) + Math.sin(x * 0.13 - y * 0.7);
    for (let r = GROUND - 4; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const x = c - mid;
        const y = r - GROUND;
        if (y < 0) {
          // Drifts against the walls and the trunks.
          if (Math.abs(x) > 27 && -y < 2 + 0.6 * lump(x, 0)) snow(c, r, 0.9);
          continue;
        }
        // Distance to the nearest cleared edge, negative on the stone.
        const walk = Math.abs(x) - 12 - y * 0.9;
        const drive = y - 5;
        const path = r < PATH ? PATH - 3 - r : r - PATH - 2;
        const edge = Math.min(walk, drive, path - 0.5);
        const ragged = edge + 0.35 * lump(x, y);
        if ((rows - r - 0.5) / FADE < bayer((c + 3) & 7, (r + 5) & 7)) set(c, r, 0);
        else if (edge < 0 || ragged < 0) {
          const joint = walk < 0 && y > 4 ? y % 6 === 0 || (Math.abs(x) + (Math.floor(y / 6) % 2) * 6) % 12 === 0 : false;
          set(c, r, y === 0 ? 3 : joint ? 2.6 : 1.6);
        } else if (ragged < 1) set(c, r, 2.7); // the shaded foot of the heap
        else {
          const heap = walk < 9 && y > 4 ? 0.12 * lump(x * 1.7, y * 1.9) + (walk < 4 ? 0.1 : -0.12) : 0;
          const print = noise(Math.floor(x / 3), Math.floor(y / 2)) > 0.93 ? 0.5 : 0;
          snow(c, r, 0.84 + 0.1 * lump(x, y * 1.6) + heap - print);
        }
      }
  }

  // Nassau Hall. x counts cells from the axis of the tower, h from the ground up.
  function hall(dot, snow) {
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
      return gap < reach && h < top ? 2.9 + 1.2 * noise(x, h) : stone(x, h);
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

    // Wings: hipped slate roof under snow, deep cornice, ten bays on each side.
    for (let h = 60; h <= 69; h++) {
      const w = 157 - 4 * (h - 60);
      for (let x = 30; x <= w; x++)
        for (const side of [-x, x]) {
          // The slate shows along the hips, and in a few places where the snow has slid off.
          const bare = w - x < 4 || (h > 66 && Math.sin(side * 0.11) + 0.6 * Math.sin(side * 0.37) > 1.1);
          if (bare) dot(side, h, 3.2);
          else snow(side, h, h === 60 ? 0.5 : 0.92 - 0.1 * noise(side, h));
        }
    }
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
    // Snow on their backs and heads, on the plinths, and on the balcony.
    [13, 14, 19, 20, 21, 22, 23].forEach((x) => [-x, x].forEach((at) => snow(at, x < 16 ? 16 : x === 19 ? 11 : 12, 1)));
    for (let x = 11; x <= 24; x++) [-x, x].forEach((at) => snow(at, 5, 0.8));
    for (let x = -9; x <= 9; x++) if (Math.abs(x) > 5) snow(x, 48, 1);

    // Belfry: columns, openings, clock, entablature.
    box(-11, 11, 97, 122, (x) => 0.5 + 0.06 * (x + 11));
    box(-12, 12, 97, 97, 3.8);
    box(-2, 2, 100, 112, (x, h) => (h === 112 && Math.abs(x) > 1 ? 1 : h < 104 && Math.abs(x) < 2 ? 5 : 3.8));
    both(6, 8, 100, 114, (x, h) => (h === 114 && Math.abs(x) !== 7 ? 1 : 3.8));
    both(4, 4, 98, 121, 2);
    both(10, 11, 98, 121, (x) => (x > 0 ? 2.6 : 1.6));
    box(-12, 12, 122, 122, 2.6);
    box(-12, 12, 123, 126, (x) => 0.7 + 0.06 * (x + 12));
    for (let h = -6; h <= 6; h++) for (let x = -6; x <= 6; x++) if (Math.hypot(x, h) < 6.5) dot(x, CLOCK + h, 0.4); // the hands come later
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

  // The clock face, with both hands at the present time in Princeton.
  function setClock() {
    const [hour, minute] = new Date().toLocaleTimeString("en-GB", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" }).split(":").map(Number);
    const put = (x, h, t) => (tones[(GROUND - 1 - CLOCK - Math.round(h)) * cols + Math.floor(cols / 2) + Math.round(x)] = t);
    for (let h = -5; h <= 5; h++) for (let x = -5; x <= 5; x++) if (Math.hypot(x, h) < 5.5) put(x, h, 5);
    [[5, 0], [-5, 0], [0, 5], [0, -5]].forEach(([x, h]) => put(x, h, 3));
    const hand = (turn, length) => {
      for (let k = 0; k <= length; k += 0.25) put(k * Math.sin(turn * 2 * Math.PI), k * Math.cos(turn * 2 * Math.PI), 0);
    };
    hand(minute / 60, 4.4);
    hand((hour + minute / 60) / 12, 2.6);
  }

  function keepTime() {
    clearTimeout(minutes);
    minutes = setTimeout(keepTime, 60050 - (Date.now() % 60000));
    if (!cols) return;
    setClock();
    for (let r = GROUND - 8 - CLOCK; r < GROUND + 6 - CLOCK; r++) for (let x = -6; x <= 6; x++) paintCell(r * cols + Math.floor(cols / 2) + x);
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

  // Every flake sinks at its own pace, sways and twinkles. It appears some way down, not at the top edge.
  function newFlake(anywhere) {
    const near = Math.random() < 0.35;
    const land = GROUND + 6 + 30 * Math.random();
    return {
      x: cols * Math.random(),
      y: anywhere ? land * Math.random() : 0,
      near,
      land,
      top: 45 * Math.random() ** 2,
      speed: (near ? 0.42 : 0.24) + 0.16 * Math.random(),
      phase: 6.28 * Math.random(),
    };
  }

  function drift() {
    flakes = flakes.map((f) => {
      f.y += f.speed;
      f.x = (f.x + 0.07 + 0.14 * Math.sin(beat * 0.035 + f.phase) + cols) % cols;
      return f.y > f.land ? newFlake() : f;
    });
  }

  function putFlakes(next) {
    for (const f of flakes) {
      const glint = Math.sin(beat * 0.09 + 3 * f.phase);
      if (f.y < f.top || glint < -0.8) continue;
      const c = Math.floor(f.x);
      const r = Math.floor(f.y);
      const under = tones[r * cols + c];
      const front = under > 1 && under < 7; // it passes before the hall or a tree
      const put = (x, y, ink) => {
        if (c + x < 0 || c + x >= cols || r + y < 0 || r + y >= rows) return;
        next.set((r + y) * cols + c + x, front ? 11 : ink);
      };
      put(0, 0, f.near ? 9 : 10);
      // A near flake opens from a speck to a small star, and closes again.
      for (let k = 1; f.near && k <= (glint > 0.7 ? 2 : glint > -0.2 ? 1 : 0); k++) [[k, 0], [-k, 0], [0, k], [0, -k]].forEach(([x, y]) => put(x, y, k > 1 ? 10 : 9));
    }
  }

  // The snow, and the cyclist in an accent jacket. Only cells that changed are repainted.
  function paintMoving() {
    const next = new Map();
    putFlakes(next);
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
    const names = ["--global-bg-color", "--px-4", "--px-3", "--px-2", "--px-1", "--global-text-color-light", "--px-accent", "--px-snow", "--px-snow-shade", "--px-flake", "--px-flake-far", "--px-flake-front"];
    inks = names.map((name) => style.getPropertyValue(name).trim());
    shade();
    setClock();
    overlay = new Map();
    for (let i = 0; i < tones.length; i++) paintCell(i);
    paintMoving();
  }

  function measure() {
    const ratio = devicePixelRatio || 1;
    const width = band.clientWidth;
    if (!width) return;
    // A cell is a whole number of device pixels, so all cells are equally large. The hall, 316 cells
    // wide, has to fit. clientHeight stays the same when a phone hides its address bar.
    const wanted = Math.round(Math.min(LARGEST, (root.clientHeight * SHARE) / ROWS) * ratio);
    const size = Math.max(1, Math.ceil(0.9 * ratio), Math.min(wanted, Math.floor((width / 316) * ratio))) / ratio;
    const w = Math.ceil(width / size - 0.01);
    const h = ROWS;
    root.style.setProperty("--scene-height", h * size + "px");
    if (size === cell && w === cols && h === rows) return;
    cell = size;
    cols = w;
    rows = h;
    // The ride starts outside the left edge, or further in on a very wide screen.
    const longest = Math.min(420, Math.floor(w / 2) + STOP + 20);
    left = left === undefined ? longest : Math.min(left, longest);
    flakes = Array.from({ length: Math.round((w * h) / 950) }, () => newFlake(true));
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w * size + "px";
    canvas.style.height = h * size + "px";
    paint();
  }

  function tick(now) {
    due = Math.max(due, now - 10) + FRAME;
    beat++;
    drift();
    if (left && started && beat % (left < 4 ? 3 : left < 10 ? 2 : 1) === 0) left--; // it slows down before it stops
    paintMoving();
    run();
  }

  // Start, continue or pause, depending on the state of the page.
  function run() {
    clearTimeout(timer);
    cancelAnimationFrame(request);
    if (!cols) return;
    if (still.matches && left) {
      left = 0;
      paintMoving();
    }
    if (still.matches || !visible || document.hidden) return;
    timer = setTimeout(() => (request = requestAnimationFrame(tick)), Math.max(0, due - performance.now() - 8));
  }

  let resizing;
  const resized = () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => (measure(), run()), 150);
  };

  measure();
  run();
  keepTime();

  // Snow falls while any of the scene is in view. The ride waits until the path is.
  new IntersectionObserver(
    (entries) => {
      const { isIntersecting, boundingClientRect: box } = entries[entries.length - 1];
      visible = isIntersecting;
      started = started || (visible && box.top + (box.height * (PATH + 1)) / rows <= innerHeight);
      run();
    },
    { threshold: Array.from({ length: 41 }, (_, i) => i / 40) }
  ).observe(band);
  document.addEventListener("visibilitychange", () => (run(), document.hidden || keepTime()));
  new MutationObserver(() => cols && paint()).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  new ResizeObserver(resized).observe(band);
  addEventListener("resize", resized); // page zoom may change only the pixel ratio
  still.addEventListener("change", run);
})();
