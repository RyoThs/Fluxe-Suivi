/* Fluxe Suivi — Dessins : outils de géométrie, pièces communes (tubes, coussins, disques, colonnes),
   silhouettes et matériel des poids libres. Voir js/dessins.js pour la règle des dessins. */

/* ---------- Outils de géométrie ---------- */
export const R = v => Math.round(v * 10) / 10;
export const P = a => a.map(p => R(p[0]) + ' ' + R(p[1])).join('L');
export const go = (p, a, l) => [
  p[0] + Math.sin((a * Math.PI) / 180) * l,
  p[1] + Math.cos((a * Math.PI) / 180) * l,
]; /* angle 0 = vers le bas, 90 = vers l'avant (droite), 180 = vers le haut */
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/* ---------- Pièces ---------- */
export const T = (...p) => `<path class="dT" d="M${P(p)}"/><path class="dH" d="M${P(p)}"/>`; /* tube + reflet */
export const Tc = d => `<path class="dT" d="${d}"/><path class="dH" d="${d}"/>`; /* tube courbe (chemin libre) */
export const pad = (a, b, e = 12) => {
  const l = R(Math.hypot(b[0] - a[0], b[1] - a[1])),
    g = R((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI);
  return `<g transform="translate(${R(a[0])} ${R(a[1])}) rotate(${g})"><rect class="dPu" x="0" y="${R(-e / 2 + 3)}" width="${l}" height="${e}" rx="${e / 2}"/><rect class="dP" x="0" y="${-e / 2}" width="${l}" height="${e}" rx="${e / 2}"/></g>`;
};
export const plate = (c, r = 17) =>
  `<circle class="dL" cx="${R(c[0])}" cy="${R(c[1])}" r="${r}"/><circle class="dLr" cx="${R(c[0])}" cy="${R(c[1])}" r="${R(r * 0.6)}"/><circle class="dLh" cx="${R(c[0])}" cy="${R(c[1])}" r="${R(Math.max(2.5, r * 0.2))}"/>`;
export const G = (...p) => `<path class="dG" d="M${P(p)}"/>`; /* poignée */
export const C = (...p) => `<path class="dC" d="M${P(p)}"/>`; /* câble */
export const pul = (c, r = 6) =>
  `<circle class="dU" cx="${R(c[0])}" cy="${R(c[1])}" r="${r}"/><circle class="dLh" cx="${R(c[0])}" cy="${R(c[1])}" r="2"/>`;
export const box = (x, y, w, h, rx = 4) => `<rect class="dK" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
export const scr = (x, y, w, h) => `<rect class="dS" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5"/>`;
export const base = (a = 28, b = 212) => T([a, 160], [b, 160]);
/* Colonne de poids. k : 'sel' = Hammer Strength Select (chapeau dégradé), 'ins' = Life Fitness Insignia (carter clair) */
export function tower(x, y, w, k) {
  const h = 160 - y,
    n = 8,
    top = 160 - 8 - n * 7;
  let s = `<rect class="${k === 'ins' ? 'dKi' : 'dK'}" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/><rect class="dW" x="${x + 6}" y="${y + 8}" width="${w - 12}" height="${h - 14}" rx="3"/>`;
  s += `<path class="dC2" d="M${x + w * 0.36} ${y + 10}V${top}M${x + w * 0.64} ${y + 10}V${top}"/>`;
  for (let i = 0; i < n; i++)
    s += `<rect class="dL" x="${x + 8}" y="${top + i * 7}" width="${w - 16}" height="5" rx="1.5"/>`;
  s += `<circle class="dLh" cx="${x + w / 2}" cy="${top + 3 * 7 + 2.5}" r="2"/>`;
  if (k === 'sel') s += `<rect class="dP" x="${x - 3}" y="${y - 4}" width="${w + 6}" height="9" rx="4.5"/>`;
  if (k === 'ins') s += `<rect class="dP" x="${x + w - 5}" y="${y + 10}" width="3" height="${h - 24}" rx="1.5"/>`;
  return s;
}
/* Bras de levier à disques (Hammer Strength, Panatta) : pivot → poignée, disque sur un « klaxon » */
export function lever(pv, h, o = {}) {
  const at = o.at ?? 0.45,
    m = mix(pv, h, at),
    side = o.side ?? -1,
    ang = Math.atan2(h[1] - pv[1], h[0] - pv[0]);
  const hn = [
    m[0] + Math.cos(ang + (side * Math.PI) / 2) * (o.off ?? 16),
    m[1] + Math.sin(ang + (side * Math.PI) / 2) * (o.off ?? 16),
  ];
  const arm = o.curve
    ? Tc(`M${R(pv[0])} ${R(pv[1])}Q${R(o.curve[0])} ${R(o.curve[1])} ${R(h[0])} ${R(h[1])}`)
    : T(pv, h);
  return (
    arm +
    T(m, hn) +
    plate(hn, o.r ?? 17) +
    (o.r2 ? plate([hn[0] + 3, hn[1] + 3], o.r2) : '') +
    `<circle class="dLh" cx="${R(pv[0])}" cy="${R(pv[1])}" r="5"/>`
  );
}
export const gripV = (h, l = 13) => G([h[0], h[1] - l], [h[0], h[1] + l]);

/* ---------- Silhouette (vue de profil, tournée vers la droite) ----------
   x,y = hanche ; t = buste ; thF/shF = cuisse/tibia de la jambe du fond ; thN/shN = jambe de devant ;
   uaF/faF, uaN/faN = bras/avant-bras du fond et de devant. Angles : 0 bas, 90 avant, 180 haut, -90 arrière. */
export function F(x, y, t, thF, shF, thN, shN, uaF, faF, uaN, faN, o = {}) {
  const k = o.k || 1,
    w = [x, y],
    s = go(w, t, 40 * k),
    h = go(s, t + (o.n || 0), 15 * k);
  const kF = go(w, thF, 36 * k),
    fF = go(kF, shF, 36 * k),
    kN = go(w, thN, 36 * k),
    fN = go(kN, shN, 36 * k);
  const eF = go(s, uaF, 27 * k),
    hF = go(eF, faF, 25 * k),
    eN = go(s, uaN, 27 * k),
    hN = go(eN, faN, 25 * k);
  const toe = (f, a) => (o.toe === false ? [] : [go(f, a + (o.ft ?? 90), 9 * k)]);
  const L = (c, p, wd) => `<path class="${c}" stroke-width="${R(wd * k)}" d="M${P(p)}"/>`;
  return {
    far: L('dBf', [w, kF, fF, ...toe(fF, shF)], 10.5) + L('dBf', [s, eF, hF], 8.5),
    mid: L('dB', [w, s], 18) + `<circle class="dBh" cx="${R(h[0])}" cy="${R(h[1])}" r="${R(9.5 * k)}"/>`,
    near: L('dB', [w, kN, fN, ...toe(fN, shN)], 11) + L('dBa', [s, eN, hN], 9),
    w,
    s,
    h,
    hF,
    hN,
    fN,
    fF,
    kN,
    kF,
    eN,
    eF,
  };
}
export const fig = (f, a = '', b = '', c = '') => f.far + a + f.mid + b + f.near + c;
/* Silhouette vue de face. aL/aR = [bras, avant-bras] (0 bas, 90 sur le côté, 180 haut) */
export function FF(cx, o = {}) {
  const k = o.k || 1,
    hy = o.hy ?? 88,
    sy = hy - (o.tl ?? 40) * k,
    lg = o.lg ?? 6;
  const sl = [cx - 15 * k, sy + 4 * k],
    sr = [cx + 15 * k, sy + 4 * k],
    aL = o.aL || [8, 0],
    aR = o.aR || aL;
  const eL = go(sl, -aL[0], 27 * k),
    hL = go(eL, -aL[1], 25 * k),
    eR = go(sr, aR[0], 27 * k),
    hR = go(eR, aR[1], 25 * k);
  const fy = o.fy ?? 160,
    kn = o.kn ?? 0;
  const L = (p, wd, c = 'dB') => `<path class="${c}" stroke-width="${R(wd * k)}" d="M${P(p)}"/>`;
  const legs = o.nolegs
    ? ''
    : L(
        [
          [cx - 8 * k, hy],
          [cx - (8 + lg / 2 + kn) * k, (hy + fy) / 2],
          [cx - (8 + lg) * k, fy],
        ],
        11
      ) +
      L(
        [
          [cx + 8 * k, hy],
          [cx + (8 + lg / 2 + kn) * k, (hy + fy) / 2],
          [cx + (8 + lg) * k, fy],
        ],
        11
      );
  const head = o.head || [cx, sy - 11 * k];
  return {
    s:
      legs +
      `<rect class="dBr" x="${R(cx - 15 * k)}" y="${R(sy)}" width="${R(30 * k)}" height="${R(hy - sy + 4)}" rx="${R(11 * k)}"/>` +
      L([sl, eL, hL], 9, 'dBa') +
      L([sr, eR, hR], 9, 'dBa') +
      `<circle class="dBh" cx="${R(head[0])}" cy="${R(head[1])}" r="${R(9.5 * k)}"/>`,
    hL,
    hR,
    sy,
  };
}

/* ---------- Matériel des poids libres ---------- */
export const bb = (p, r = 19) => plate(p, r); /* barre vue de bout */
export const db = (p, far) =>
  `<circle class="${far ? 'dLf' : 'dL'}" cx="${R(p[0])}" cy="${R(p[1])}" r="8.5"/><circle class="dLh" cx="${R(p[0])}" cy="${R(p[1])}" r="2.5"/>`;
export const dbV = p =>
  `<rect class="dL" x="${R(p[0] - 5)}" y="${R(p[1] - 17)}" width="10" height="10" rx="3"/><rect class="dL" x="${R(p[0] - 5)}" y="${R(p[1] + 7)}" width="10" height="10" rx="3"/>`;
export const dbH = p =>
  `<rect class="dL" x="${R(p[0] - 17)}" y="${R(p[1] - 5)}" width="10" height="10" rx="3"/><rect class="dL" x="${R(p[0] + 7)}" y="${R(p[1] - 5)}" width="10" height="10" rx="3"/>`;
export const kb = p =>
  `<path class="dG" d="M${R(p[0] - 6)} ${R(p[1] + 6)}Q${R(p[0])} ${R(p[1] - 7)} ${R(p[0] + 6)} ${R(p[1] + 6)}"/><circle class="dK" cx="${R(p[0])}" cy="${R(p[1] + 16)}" r="11"/>`;
export const bench = (a, b, y = 120) =>
  T([a + 10, y], [a + 10, 160]) + T([b - 10, y], [b - 10, 160]) + pad([a, y], [b, y], 12);
export const mat = (a = 34, b = 206) => `<rect class="dM" x="${a}" y="154" width="${b - a}" height="6" rx="3"/>`;
/* Poste à poulie (vue de profil) à droite : x = bord avant, py = hauteur de la poulie */
export const ctow = (x, py) =>
  `<rect class="dK" x="${x}" y="20" width="26" height="140" rx="5"/><rect class="dW" x="${x + 5}" y="28" width="16" height="126" rx="3"/>` +
  (() => {
    let s = '';
    for (let i = 0; i < 7; i++)
      s += `<rect class="dL" x="${x + 7}" y="${103 + i * 7}" width="12" height="5" rx="1.5"/>`;
    return s;
  })() +
  pul([x - 2, py]);
