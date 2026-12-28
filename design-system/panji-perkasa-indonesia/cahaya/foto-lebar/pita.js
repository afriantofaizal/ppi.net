/* Pita neon yang mengitari orang di foto. Bagian belakang digambar di bawah lapis orang, bagian depan di atasnya. */
function pitaFoto(kBelakang, kDepan, nama, bingkai) {
  const s = adegan[nama], f = s[bingkai], [W, H] = f.ukuran, w = f.lebar * W, h = (w * 1600) / 2400, X = f.x * W, Y = f.y * H, p = s.pita, N = 420, tebal = w * 0.0165;
  const B = painter(kBelakang), D = painter(kDepan), alas = () => new OffscreenCanvas(W, H).getContext("2d"), lapis = { 0: alas(), 1: alas() }, cincin = alas();
  const cr = (a, b, c, d, u) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  const jalur = Array.from({ length: N + 1 }, (_, i) => { const q = (i / N) * (p.length - 1), k = Math.min(p.length - 2, Math.floor(q)), u = q - k, P4 = [p[Math.max(0, k - 1)], p[k], p[k + 1], p[Math.min(p.length - 1, k + 2)]], v = (c) => cr(P4[0][c], P4[1][c], P4[2][c], P4[3][c], u); return { x: X + v(0) * w, y: Y + v(1) * h, t: Math.max(0.01, v(2)), d: p[k][3] * (1 - u) + p[k + 1][3] * u > 0.5 ? 1 : 0 }; });
  const panjang = [0]; for (let i = 1; i <= N; i++) panjang.push(panjang[i - 1] + Math.hypot(jalur[i].x - jalur[i - 1].x, jalur[i].y - jalur[i - 1].y)); const U = panjang.map((v) => v / panjang[N]);
  const r = rng(31), debu = Array.from({ length: 40 }, () => ({ i: Math.floor(r() * N), a: r() * TAU, j: tebal * (0.9 + r() * 3.2), f: r(), s: 0.7 + r() * 1.7 }));
  const topeng = (g) => { const m = g.createLinearGradient(f.pitaKiri[0] * W, 0, f.pitaKiri[1] * W, 0); m.addColorStop(0, "rgba(0,0,0,0)"); m.addColorStop(1, "#000"); g.globalCompositeOperation = "destination-in"; g.fillStyle = m; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "source-over"; };
  return (t) => {
    // Pitanya berayun pelan, ujungnya diam
    const q = jalur.map((o, i) => { const e = Math.sin(U[i] * Math.PI); return { ...o, x: o.x, y: o.y + e * tebal * (0.34 * Math.sin((t / DUR) * TAU + U[i] * 7) + 0.18 * Math.sin((t / DUR) * TAU * 2 + U[i] * 11)) }; });
    const normal = q.map((o, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(N, i + 1)], m = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [-(b.y - a.y) / m, (b.x - a.x) / m]; });
    const kilau = (u) => Math.max(pulse(u, t, 1, 0, 0.2), pulse(u, t, 1, 0.5, 0.2));
    const warna = (u) => { const k = 0.5 + 0.5 * Math.sin(u * 7.5 - (t / DUR) * TAU + 0.6); return mix(mix(VIOLET, [224, 78, 214], k), PINK, smooth(0.45, 1, k)); };
    for (const z of [0, 1]) {
      const g = lapis[z]; g.clearRect(0, 0, W, H); g.lineCap = "round"; g.lineJoin = "round";
      // Penampang bulat: tepi gelap, badan, lalu garis kilap
      for (const [lb, geser, c] of [[1, 0, (u) => mix(warna(u), [70, 12, 110], 0.5)], [0.8, -0.03, (u) => mix(warna(u), WHITE, 0.55 * kilau(u))], [0.5, -0.1, (u) => mix(warna(u), WHITE, 0.24 + 0.6 * kilau(u))], [0.17, -0.2, (u) => mix(warna(u), WHITE, 0.72 + 0.28 * kilau(u))]])
        for (let i = 0; i < N; i++) { const a = q[i], b = q[i + 1]; if (a.d !== z && b.d !== z) continue; const T = tebal * a.t, [nx, ny] = normal[i], [mx, my] = normal[i + 1]; g.strokeStyle = rgba(c(U[i]), 1); g.lineWidth = Math.max(0.4, T * lb); g.beginPath(); g.moveTo(a.x + nx * T * geser * Math.sign(-ny || 1) * -1, a.y - Math.abs(ny) * T * -geser); g.lineTo(b.x + mx * tebal * b.t * geser * Math.sign(-my || 1) * -1, b.y - Math.abs(my) * tebal * b.t * -geser); g.stroke(); }
      // Dua helai tipis yang menemani
      for (const [o, ph, al] of [[1.15, 0, 0.5], [-1.35, 2, 0.34]]) for (let i = 0; i < N; i++) { const a = q[i], b = q[i + 1]; if (a.d !== z) continue; const e = (k) => tebal * (0.35 + q[k].t * 0.65) * o * (1 + 0.45 * Math.sin(U[k] * 9 + ph + 0.5 * Math.sin((t / DUR) * TAU + ph))), u = U[i], ed = smooth(0, 0.12, u) * (1 - smooth(0.86, 1, u)); g.strokeStyle = rgba(mix(warna(u), WHITE, 0.25), al * ed * (0.45 + 0.9 * kilau(u))); g.lineWidth = Math.max(0.7, w * 0.0011); g.lineCap = "butt"; g.beginPath(); g.moveTo(a.x + normal[i][0] * e(i), a.y + normal[i][1] * e(i)); g.lineTo(b.x + normal[i + 1][0] * e(i + 1), b.y + normal[i + 1][1] * e(i + 1)); g.stroke(); }
      topeng(g);
      const K = z ? D : B, c = K.g; c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, W, H);
      // Bayangan tipis di badan, supaya pitanya terasa di depan
      if (z) { cincin.clearRect(0, 0, W, H); cincin.globalCompositeOperation = "source-over"; cincin.drawImage(g.canvas, 0, 0); cincin.globalCompositeOperation = "source-in"; cincin.fillStyle = "rgb(16,2,24)"; cincin.fillRect(0, 0, W, H); c.globalAlpha = 0.5; c.filter = `blur(${tebal * 0.5}px)`; c.drawImage(cincin.canvas, 0, tebal * 0.85); }
      c.globalCompositeOperation = "lighter";
      for (const [bl, a] of [[4.2, 0.62], [1.7, 0.5], [0.55, 0.42]]) { c.filter = `blur(${tebal * bl}px)`; c.globalAlpha = a; c.drawImage(g.canvas, 0, 0); }
      c.filter = "blur(0.5px)"; c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.drawImage(g.canvas, 0, 0); c.filter = "none"; c.globalCompositeOperation = "lighter";
      for (const o of debu) { const m = q[o.i]; if (m.d !== z || m.x < f.pitaKiri[1] * W) continue; const k = (o.f + t / DUR) % 1, al = Math.sin(k * Math.PI) ** 2 * 0.7, x = m.x + Math.cos(o.a) * o.j * (0.5 + k), y = m.y + Math.sin(o.a) * o.j * (0.5 + k) - k * tebal; K.dot(x, y, o.s * 5, PINK, al * 0.5); K.disc(x, y, o.s, WHITE, al); }
    }
  };
}
