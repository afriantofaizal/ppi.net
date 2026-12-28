/* Lukisan cahaya PPI: garis cahaya tipis di atas ungu tua. Setiap bingkai dihitung dari waktu t saja,
   dan semua gerak berulang tepat dalam DUR detik, jadi videonya menyambung tanpa jeda. */
const DUR = 6, TAU = Math.PI * 2;
const NIGHT = [30, 4, 41], PINK = [244, 114, 182], ROSE = [255, 70, 160], VIOLET = [150, 88, 255], WHITE = [255, 236, 250];
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const rgba = (c, a) => `rgba(${c.map(Math.round).join(",")},${Math.max(0, a).toFixed(4)})`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const bez = (p, u) => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]]; };

function painter(cv) {
  const W = cv.width, H = cv.height, g = cv.getContext("2d");
  const line = (pts, color, width, alpha) => { // alpha(u) sepanjang garis
    g.lineCap = "butt"; g.lineWidth = width;
    const n = pts.length - 1, step = 2;
    for (let i = 0; i < n; i += step) {
      const u = (i + step / 2) / n, a = alpha(u); if (a < 0.004) continue;
      g.strokeStyle = rgba(typeof color === "function" ? color(u) : color, a);
      g.beginPath(); g.moveTo(...pts[i]); for (let k = 1; k <= step && i + k <= n; k++) g.lineTo(...pts[i + k]); g.stroke();
    }
  };
  const dot = (x, y, r, c, a) => { const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, rgba(c, a)); d.addColorStop(0.25, rgba(c, a * 0.45)); d.addColorStop(1, rgba(c, 0)); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const disc = (x, y, r, c, a) => { g.fillStyle = rgba(c, a); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const haze = (x, y, rx, ry, c, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const d = g.createRadialGradient(0, 0, 0, 0, 0, 1); for (let i = 0; i <= 8; i++) { const k = i / 8; d.addColorStop(k, rgba(c, a * Math.pow(1 - k, 2.2))); } g.fillStyle = d; g.fillRect(-1, -1, 2, 2); g.restore(); };
  return { g, W, H, line, dot, disc, haze };
}
/* Denyut cahaya yang berjalan di sepanjang garis. laps harus bilangan bulat supaya menyambung. */
const pulse = (u, t, laps, phase, len = 0.16) => { const x = (((u - (t / DUR) * laps - phase) % 1) + 1) % 1; const d = 1 - x; return d < len ? Math.pow(1 - d / len, 2) * smooth(0, 0.028, d) * 1.35 : 0; };
const sway = (t, k, p) => Math.sin((t / DUR) * TAU * k + p);

/* Seberkas garis di sekitar satu lengkung. */
function ribbon(P, t, { curve, n, spread, seed, w = 1.4, bright = 0.5, laps = 1, ends = [0.12, 0.88], c1 = VIOLET, c2 = PINK, twist = 1.2 }) {
  const r = rng(seed), S = 72;
  for (let i = 0; i < n; i++) {
    const k = n > 1 ? i / (n - 1) - 0.5 : 0, ph = r() * TAU, amp = 0.35 + r() * 0.65, near = Math.pow(r(), 3), fl = r();
    const pts = [];
    for (let s = 0; s <= S; s++) {
      const u = s / S, [x, y] = curve(u), [x2, y2] = curve(Math.min(1, u + 0.004)), [x1, y1] = curve(Math.max(0, u - 0.004));
      const dx = x2 - x1, dy = y2 - y1, m = Math.hypot(dx, dy) || 1;
      const o = spread(u) * (k * Math.cos(u * Math.PI * twist + 0.3 * sway(t, 1, ph * 0.2)) * 1.5 + 0.16 * amp * Math.sin(u * 5 + ph + 0.5 * sway(t, 1, ph)));
      pts.push([x - (dy / m) * o, y + (dx / m) * o]);
    }
    const col = mix(c1, c2, clamp(0.5 + k * 1.1 + (r() - 0.5) * 0.5)), base = bright * (0.16 + 0.5 * near);
    const env = (u) => smooth(0, ends[0], u) * (1 - smooth(ends[1], 1, u));
    P.line(pts, col, w * (0.55 + near * 1.6), (u) => env(u) * (base + bright * 0.9 * pulse(u, t, laps, fl)));
    if (near > 0.5) P.line(pts, mix(col, WHITE, 0.7), w * 0.8, (u) => env(u) * (0.35 * near + pulse(u, t, laps, fl, 0.1)) * bright);
  }
}

const motifs = {
  /* Pita cahaya umum, sama dengan pita di foto sampul. */
  arus(P, t, { cx, cy, R, W, H }) {
    P.haze(cx, cy, R * 2.6, R * 1.5, VIOLET, 0.2); P.haze(cx + R * 0.6, cy + R * 0.2, R * 1.5, R * 0.9, ROSE, 0.2);
    const c = (dx, dy) => (u) => bez([[W * 1.06, cy - R * (0.95 + dy)], [cx + R * (0.5 + dx), cy - R * (1.05 - dy)], [cx + R * (1.1 + dx), cy + R * (1.15 + dy)], [cx - R * (2.3 + dx), cy + R * (0.75 - dy)]], u);
    ribbon(P, t, { curve: c(0, 0), n: 64, spread: (u) => R * (0.1 + 0.5 * Math.pow(Math.sin(u * Math.PI), 1.5)), seed: 5, ends: [0.02, 0.45], w: 1.7, bright: 0.6 });
    ribbon(P, t, { curve: c(0.35, -0.3), n: 26, spread: (u) => R * (0.25 + 0.35 * u), seed: 11, ends: [0.02, 0.35], bright: 0.26, c1: VIOLET, c2: ROSE, twist: 0.8 });
  },
  /* Serat kaca: berkas masuk dari kanan, ujungnya menyala. */
  "fiber-optic"(P, t, { cx, cy, R, W }) {
    P.haze(cx - R * 0.15, cy + R * 0.12, R * 1.7, R * 1.35, VIOLET, 0.3); P.haze(cx - R * 0.35, cy + R * 0.15, R * 0.95, R * 0.8, ROSE, 0.3);
    const r = rng(21), N = 190, tips = [];
    for (let i = 0; i < N; i++) {
      const a = r() * TAU, q = Math.sqrt(r()), z = r(), ex = cx - R * 0.42 + Math.cos(a) * q * R * 0.62 - z * R * 0.4, ey = cy + R * 0.2 + Math.sin(a) * q * R * 0.66 + z * R * 0.1;
      const wy = Math.sin(a) * q * R * 0.17, wx = Math.cos(a) * q * R * 0.1, fl = r(), near = Math.pow(z, 2.2);
      const c = [[Math.max(W * 1.05, cx + R * 2), cy - R * 0.92 + wy * 1.4], [cx + R * 1.15 + wx, cy - R * 0.62 + wy], [cx + R * 0.35 + wx, cy - R * 0.16 + wy * 1.8], [ex, ey]];
      const pts = Array.from({ length: 45 }, (_, s) => bez(c, s / 44)), col = mix(VIOLET, PINK, clamp(0.25 + z * 0.8));
      P.line(pts, col, 0.7 + near * 1.5, (u) => (0.05 + 0.2 * near) * (0.35 + 0.65 * u) + 0.6 * pulse(u, t, 1, fl, 0.13) * (0.4 + 0.6 * z));
      tips.push([ex, ey, z, fl, col]);
    }
    for (const [x, y, z, fl, col] of tips) {
      const hit = pulse(1 - 1e-4, t, 1, fl, 0.22), b = 0.42 + 0.58 * hit, s = R * (0.0045 + 0.0105 * z * z);
      P.dot(x, y, s * 7, col, 0.5 * b); P.disc(x, y, s, mix(col, WHITE, 0.75), 0.95 * b);
    }
  },
  /* Menara dan gelombang radio. */
  wireless(P, t, { cx, cy, R, W, H }) {
    const top = cy - R * 0.5, base = cy + R * 1.45, floor = Math.min(H, cy + R * 1.2);
    P.haze(cx, top + R * 0.1, R * 1.9, R * 1.5, VIOLET, 0.3); P.haze(cx, top, R * 0.8, R * 0.7, ROSE, 0.34); P.haze(cx, floor + R * 0.15, R * 3, R * 0.55, ROSE, 0.3);
    for (let i = 0; i < 6; i++) {
      const f = (i / 6 + t / DUR) % 1, rad = R * (0.16 + 1.55 * f), a = smooth(0, 0.08, f) * Math.pow(1 - f, 1.5);
      for (const side of [0, Math.PI]) {
        const pts = Array.from({ length: 49 }, (_, s) => { const q = side - 0.72 + (s / 48) * 1.44; return [cx + Math.cos(q) * rad, top + Math.sin(q) * rad]; });
        const env = (u) => Math.pow(Math.sin(u * Math.PI), 0.8);
        P.line(pts, VIOLET, R * 0.05, (u) => 0.13 * a * env(u)); P.line(pts, PINK, R * 0.018, (u) => 0.4 * a * env(u)); P.line(pts, WHITE, R * 0.006, (u) => 0.95 * a * env(u));
      }
    }
    const half = (y) => R * (0.045 + 0.25 * Math.pow(clamp((y - top) / (base - top)), 1.15)), seg = (a, b, w, al) => { P.line([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], mix(PINK, WHITE, 0.25), w, () => al); };
    const ys = [0, 0.1, 0.21, 0.33, 0.46, 0.6, 0.76, 0.94, 1.14].map((k) => top + (base - top) * k * 0.9), dim = (y) => 0.85 * (1 - smooth(cy + R * 0.35, floor + R * 0.05, y));
    ys.forEach((y, i) => {
      const h = half(y), a = dim(y), y2 = ys[i + 1]; seg([cx - h, y], [cx + h, y], 1.6, a); if (!y2) return; const h2 = half(y2), b = dim(y2);
      seg([cx - h, y], [cx - h2, y2], 2.6, (a + b) / 2); seg([cx + h, y], [cx + h2, y2], 2.6, (a + b) / 2); seg([cx - h, y], [cx + h2, y2], 1.2, b * 0.7); seg([cx + h, y], [cx - h2, y2], 1.2, b * 0.7);
    });
    seg([cx, top - R * 0.26], [cx, top], 2.4, 0.9);
    for (const [dx, dy] of [[-0.12, 0.02], [0.12, 0.02], [-0.13, 0.2], [0.13, 0.2]]) { P.g.strokeStyle = rgba(mix(PINK, WHITE, 0.4), 0.9); P.g.lineWidth = 2; P.g.beginPath(); P.g.roundRect(cx + R * dx - R * 0.025, top + R * dy, R * 0.05, R * 0.15, R * 0.012); P.g.stroke(); }
    const beat = 0.6 + 0.4 * sway(t, 2, 0); P.dot(cx, top - R * 0.27, R * 0.2, ROSE, 0.8 * beat); P.disc(cx, top - R * 0.27, R * 0.014, WHITE, 1);
    const r = rng(8); for (let i = 0; i < 90; i++) { const x = cx + (r() - 0.5) * R * 5.2, y = floor + R * (0.02 + r() * 0.2), s = R * (0.006 + r() * 0.02), a = 0.12 + 0.35 * r(); P.disc(x, y, s, mix(VIOLET, PINK, r()), a * (0.75 + 0.25 * sway(t, 1 + (i % 2), r() * TAU)) * (1 - smooth(1.6, 2.6, Math.abs(x - cx) / R))); }
  },
  /* Lengkung bumi, satelit di orbit, dan pancaran ke lokasi terpencil. */
  "v-sat"(P, t, { cx, cy, R, W, H }) {
    const ER = R * 3.1, ex = cx + R * 0.1, ey = cy + R * 0.62 + ER, r = rng(4), edge = (x) => ey - Math.sqrt(Math.max(0, ER * ER - (x - ex) ** 2));
    for (let i = 0; i < 150; i++) { const x = r() * W, y = r() * edge(clamp(x, ex - ER * 0.9, ex + ER * 0.9)), s = 0.5 + r() * 1.1; P.disc(x, y, s, WHITE, (0.12 + 0.5 * r()) * (0.7 + 0.3 * sway(t, 1 + (i % 3), r() * TAU))); }
    P.haze(cx, cy + R * 0.55, R * 2.6, R * 1.05, VIOLET, 0.34);
    const g = P.g; g.save(); g.globalCompositeOperation = "source-over"; const body = g.createRadialGradient(ex, ey, ER * 0.72, ex, ey, ER); body.addColorStop(0, rgba(NIGHT, 1)); body.addColorStop(0.9, rgba([38, 6, 54], 1)); body.addColorStop(1, rgba([92, 24, 104], 1)); g.fillStyle = body; g.beginPath(); g.arc(ex, ey, ER, 0, TAU); g.fill(); g.restore();
    const arc = (rad, a0, a1) => Array.from({ length: 121 }, (_, s) => { const q = a0 + (s / 120) * (a1 - a0); return [ex + Math.cos(q) * rad, ey + Math.sin(q) * rad]; }), A0 = -Math.PI / 2 - 0.95, A1 = -Math.PI / 2 + 0.95, bell = (u) => Math.pow(Math.sin(u * Math.PI), 1.6);
    P.line(arc(ER + R * 0.03, A0, A1), VIOLET, R * 0.12, (u) => 0.16 * bell(u)); P.line(arc(ER + R * 0.012, A0, A1), ROSE, R * 0.045, (u) => 0.3 * bell(u)); P.line(arc(ER, A0, A1), WHITE, R * 0.008, (u) => 0.9 * bell(u));
    for (let i = 0; i < 320; i++) { const hub = Math.floor(r() * 9), q = -Math.PI / 2 + (hub - 4) * 0.13 + (r() + r() + r() - 1.5) * 0.09, k = clamp(0.12 + (hub * 0.37) % 0.6 + (r() + r() - 1) * 0.22), d = ER * (1 - 0.012 - 0.2 * k * k), x = ex + Math.cos(q) * d, y = ey + Math.sin(q) * d, cl = 0.9; P.disc(x, y, R * (0.002 + 0.0042 * r()), mix([255, 170, 190], WHITE, r()), 0.65 * cl * (1 - k * 0.7)); }
    const orb = (q) => [cx + Math.cos(q) * R * 1.75 + R * 0.1, cy - R * 0.28 + Math.sin(q) * R * 0.52 - Math.cos(q) * R * 0.28], O = Array.from({ length: 161 }, (_, s) => orb((s / 160) * TAU));
    const st = -Math.PI / 2 - 0.55 + 0.42 * sway(t, 1, Math.PI / 2), hid = (u) => { const [x, y] = orb(u * TAU); return y > edge(x) - 2 ? 0 : 1; };
    P.line(O, PINK, 1.4, (u) => 0.34 * hid(u) * (0.35 + 0.65 * smooth(-1, 1, -Math.sin(u * TAU))));
    const [sx, sy] = orb(st);
    [[-0.95, 0], [-0.05, 0.2], [0.8, 0.45]].forEach(([dx, ph], i) => {
      const gx = cx + R * dx, gy = edge(gx) + R * 0.03, pts = Array.from({ length: 41 }, (_, s) => [sx + ((gx - sx) * s) / 40, sy + ((gy - sy) * s) / 40]);
      P.line(pts, VIOLET, 5, () => 0.08); P.line(pts, PINK, 1.5, (u) => 0.22 + 0.9 * pulse(u, t, 2, ph + 0.13, 0.2));
      const b = 0.6 + 0.4 * sway(t, 2, i * 2); P.dot(gx, gy, R * 0.14, ROSE, 0.85 * b); P.disc(gx, gy, R * 0.014, WHITE, 1);
      const f = (t / DUR * 2 + ph) % 1; g.strokeStyle = rgba(PINK, 0.7 * (1 - f)); g.lineWidth = 1.6; g.beginPath(); g.ellipse(gx, gy, R * 0.17 * f, R * 0.055 * f, 0, 0, TAU); g.stroke();
    });
    P.haze(sx, sy, R * 0.55, R * 0.55, ROSE, 0.5); g.save(); g.translate(sx, sy); g.rotate(-0.42); const u = R * 0.05; g.lineWidth = 2; g.strokeStyle = rgba(WHITE, 0.95);
    g.globalCompositeOperation = "source-over"; g.fillStyle = rgba([60, 14, 78], 1); g.beginPath(); g.roundRect(-u * 0.75, -u, u * 1.5, u * 2, u * 0.25); g.fill(); g.stroke();
    for (const s of [-1, 1]) { g.fillStyle = rgba([120, 40, 150], 1); g.beginPath(); g.rect(s > 0 ? u * 1.3 : -u * 4.3, -u * 0.72, u * 3, u * 1.44); g.fill(); g.stroke(); g.lineWidth = 1; for (let i = 1; i < 4; i++) { const x = (s > 0 ? u * 1.3 : -u * 4.3) + (u * 3 * i) / 4; g.beginPath(); g.moveTo(x, -u * 0.72); g.lineTo(x, u * 0.72); g.stroke(); } g.lineWidth = 2; g.beginPath(); g.moveTo(s * u * 0.75, 0); g.lineTo(s * u * 1.3, 0); g.stroke(); }
    g.restore();
  },
  /* Satu perangkat pusat yang tersambung ke perangkat lain. */
  smartconnect(P, t, { cx, cy, R }) {
    P.haze(cx, cy, R * 2, R * 1.5, VIOLET, 0.32); P.haze(cx, cy, R * 0.9, R * 0.9, ROSE, 0.36);
    const g = P.g, nodes = [[-1.05, -0.4, "laptop"], [-0.78, 0.72, "phone"], [0.2, -0.96, "camera"], [1.05, -0.3, "lamp"], [0.8, 0.74, "printer"]];
    nodes.forEach(([dx, dy], i) => {
      const x = cx + dx * R, y = cy + dy * R, c = [[cx, cy], [cx + dx * R * 0.55, cy + dy * R * 0.05], [cx + dx * R * 0.55, cy + dy * R * 0.95], [x, y]];
      ribbon(P, t, { curve: (u) => bez(c, u), n: 11, spread: (u) => R * 0.1 * Math.sin(u * Math.PI), seed: 40 + i, bright: 0.55, laps: i % 2 ? 1 : 2, ends: [0.05, 0.95], w: 1.5, twist: 1.6 });
    });
    const tile = (x, y, s, glow, draw) => {
      P.dot(x, y, s * 2.3, ROSE, glow); g.save(); g.translate(x, y); g.globalCompositeOperation = "source-over";
      const f = g.createLinearGradient(-s, -s, s, s); f.addColorStop(0, "rgba(104,40,128,1)"); f.addColorStop(1, "rgba(40,8,54,1)"); g.fillStyle = f; g.beginPath(); g.roundRect(-s, -s, s * 2, s * 2, s * 0.5); g.fill();
      const b = g.createLinearGradient(-s, -s, s, s); b.addColorStop(0, "rgba(255,205,235,.95)"); b.addColorStop(0.5, "rgba(244,114,182,.35)"); b.addColorStop(1, "rgba(180,110,255,.7)"); g.strokeStyle = b; g.lineWidth = Math.max(1.5, s * 0.035); g.stroke();
      g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = s * 0.075; g.scale(s / 24, s / 24); g.lineWidth = 1.9; draw(g); g.restore();
    };
    const path = (g, d) => g.stroke(new Path2D(d));
    const icon = {
      laptop: (g) => { g.beginPath(); g.roundRect(-10, -8, 20, 13, 2); g.stroke(); path(g, "M-14 9H14"); },
      phone: (g) => { g.beginPath(); g.roundRect(-6.5, -11, 13, 22, 3); g.stroke(); path(g, "M-1.5 7.5H1.5"); },
      camera: (g) => { g.beginPath(); g.arc(0, -3, 8, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, -3, 3, 0, TAU); g.stroke(); path(g, "M0 5V10M-6 10H6"); },
      lamp: (g) => { path(g, "M-3.5 5C-3.5 2-8 0-8-5A8 8 0 0 1 8-5C8 0 3.5 2 3.5 5ZM-3 9H3M-1.5 12H1.5"); },
      printer: (g) => { g.beginPath(); g.roundRect(-11, -4, 22, 10, 2.5); g.stroke(); path(g, "M-6-4V-10H6V-4M-6 2H6V11H-6Z"); },
    };
    nodes.forEach(([dx, dy, k], i) => tile(cx + dx * R, cy + dy * R, R * 0.17, 0.24 + 0.14 * sway(t, 1, i * 1.3), icon[k]));
    for (let i = 0; i < 3; i++) { const f = (i / 3 + t / DUR) % 1, s = R * (0.3 + 0.4 * f); g.strokeStyle = rgba(PINK, 0.4 * Math.pow(1 - f, 1.6) * smooth(0, 0.1, f)); g.lineWidth = 2; g.beginPath(); g.roundRect(cx - s, cy - s, s * 2, s * 2, s * 0.5); g.stroke(); }
    tile(cx, cy, R * 0.29, 0.6, (g) => { g.beginPath(); g.roundRect(-12, 1, 24, 9, 2.5); g.stroke(); path(g, "M-7 1V-5M7 1V-5M-7 5.5H-6.9M-3 5.5H-2.9M4 5.5H8M-4.5-7.5A6.5 6.5 0 0 1 4.5-7.5M-8-11A11.5 11.5 0 0 1 8-11"); });
  },
  /* Perisai dari garis cahaya. Arus data yang datang terbelah di sekitarnya. */
  securenet(P, t, { cx, cy, R, W }) {
    P.haze(cx, cy, R * 1.9, R * 1.5, VIOLET, 0.34); P.haze(cx, cy, R * 0.85, R * 0.95, ROSE, 0.32);
    const r = rng(61);
    for (let i = 0; i < 46; i++) {
      const s = i % 2 ? 1 : -1, k = r(), y0 = cy + s * R * (0.05 + k * 0.85), by = cy + s * R * (1.0 + k * 0.32), fl = r(), near = Math.pow(r(), 3);
      const pts = Array.from({ length: 73 }, (_, q) => { const u = q / 72, x = cx + R * 2.5 - u * R * 5, b = Math.exp(-Math.pow((x - cx) / (R * 0.85), 2)); return [x, y0 + (by - y0) * b + R * 0.02 * Math.sin(u * 9 + fl * 6 + sway(t, 1, fl * 6))]; });
      P.line(pts, mix(VIOLET, PINK, r()), 0.9 + near * 1.8, (u) => Math.pow(Math.sin(u * Math.PI), 0.9) * (0.1 + 0.25 * near + 0.75 * pulse(u, t, 1, fl, 0.12)));
    }
    const shield = (q) => { const u = q < 0.5 ? q * 2 : 2 - q * 2, s = q < 0.5 ? 1 : -1; const p = u < 0.36 ? bez([[0, -1], [0.25, -0.82], [0.55, -0.72], [0.82, -0.7]], u / 0.36) : bez([[0.82, -0.7], [0.92, 0.1], [0.62, 0.72], [0, 1.02]], (u - 0.36) / 0.64); return [p[0] * s, p[1]]; };
    for (let i = 0; i < 26; i++) {
      const k = i / 25, sc = R * (0.6 + 0.17 * k + 0.012 * sway(t, 1, i)), ph = r() * TAU, near = i === 25 ? 1 : Math.pow(r(), 2) * 0.6;
      const pts = Array.from({ length: 121 }, (_, q) => { const [x, y] = shield(q / 120), w = 1 + 0.018 * Math.sin((q / 120) * TAU * 3 + ph) * (1 - k); return [cx + x * sc * w, cy + y * sc * w]; });
      P.line(pts, mix(VIOLET, PINK, k), i === 25 ? 3 : 1.2, (u) => 0.1 + 0.4 * near + 0.7 * pulse(u, t, 1, ph / TAU, 0.22));
      if (i === 25) { P.line(pts, ROSE, 14, () => 0.12); P.line(pts, WHITE, 1.4, () => 0.8); }
    }
    const g = P.g; g.save(); g.translate(cx, cy); g.scale(R / 100, R / 100); g.lineCap = "round"; g.lineJoin = "round"; const tick = new Path2D("M-22 2L-6 18L25-17"); for (const [w, c, a, b] of [[16, ROSE, 0.55, 9], [9, PINK, 0.6, 3], [5, WHITE, 1, 0]]) { g.filter = b ? `blur(${(b * R) / 100}px)` : "none"; g.lineWidth = w; g.strokeStyle = rgba(c, a); g.stroke(tick); } g.restore();
  },
};

/* Dipanggil dari lebar.html dan kotak.html. */
function lukis(canvas, name, box) {
  const P = painter(canvas), { W, H, g } = P, b = { W, H, cx: W * box.x, cy: H * box.y, R: Math.min(W, H) * box.r };
  // Bintik halus dan tetap, supaya gradasi gelapnya tidak bergaris saat dijadikan video.
  const grain = new OffscreenCanvas(W, H), gg = grain.getContext("2d"), im = gg.createImageData(W, H), r = rng(99);
  for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 7; } gg.putImageData(im, 0, 0);
  return (t) => {
    g.globalCompositeOperation = "source-over"; g.fillStyle = rgba(NIGHT, 1); g.fillRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
    motifs[name](P, t % DUR, b);
    g.globalCompositeOperation = "source-over"; g.drawImage(grain, 0, 0);
  };
}
