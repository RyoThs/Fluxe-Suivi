/* Fluxe Suivi — Dessins : gabarits de machines (presse, rowing, tirage, leg extension, presse 45°,
   pec deck, abducteurs, crunch, lombaires, assistée, mollets), réutilisés par plusieurs dessins. */
import {go, T, Tc, pad, plate, G, C, pul, box, base, tower, lever, gripV} from './pieces.js';

/* ---------- Gabarits de machines ---------- */
/* Presse assise (développés) : b = inclinaison du dossier, h = poignée, k = colonne ('s','sel','ins') sinon disques, pa = style Panatta */
export function press(o = {}) {
  const y = o.y ?? 118,
    b = o.b ?? 10,
    h = o.h || [152, 84],
    bs = [70, y - 3],
    bt = go(bs, 180 + b, 62);
  let s = base(24, 206) + T([96, y + 6], [96, 160]);
  if (o.k) {
    s +=
      tower(14, 24, 38, o.k) +
      T([52, 30], [96, 30]) +
      T([96, 30], [h[0] - 4, h[1] - 6]) +
      gripV(h) +
      `<circle class="dLh" cx="96" cy="30" r="5"/>`;
  } else {
    const pv = o.pv || [94, 26];
    s +=
      T([44, 160], [44, 38]) +
      Tc(`M44 38Q44 ${pv[1]} ${pv[0] - 14} ${pv[1]}`) +
      T([pv[0] - 14, pv[1]], pv) +
      lever(pv, h, o.pa ? {curve: [h[0] + 8, pv[1] + 8], at: 0.4, r: 17, r2: 12} : {}) +
      gripV(h);
    if (o.pa) s += T([170, 160], [170, 142]) + plate([170, 136], 10);
  }
  return s + pad(bs, bt, 13) + pad([66, y], [126, y], 12);
}
/* Rowing poitrine appuyée : h = poignée, k = colonne sinon disques */
export function row(o = {}) {
  const h = o.h || [168, 82];
  let s = base(30, 214) + T([84, 126], [84, 160]) + T([128, 160], [128, 96]);
  if (o.k) {
    s +=
      tower(186, 24, 34, o.k) +
      T([186, 30], [150, 30]) +
      T([150, 30], [h[0], h[1] - 6]) +
      `<circle class="dLh" cx="150" cy="30" r="5"/>`;
  } else {
    const pv = o.pv || [182, 24];
    s +=
      T([200, 160], [200, 34], pv) +
      lever(pv, h, {side: 1, at: 0.5, off: 18, ...(o.pa ? {curve: [pv[0] + 10, h[1] - 10], r2: 12} : {})});
  }
  return s + gripV(h) + pad([60, 120], [106, 120], 12) + pad([124, 112], [134, 58], 13);
}
/* Tirage vertical : k = colonne (barre au câble) sinon levier à disques par-dessus la tête */
export function pull(o = {}) {
  let s = base(26, 210) + T([88, 132], [88, 160]);
  if (o.k) {
    s +=
      tower(150, 22, 44, o.k) +
      T([150, 30], [66, 30]) +
      pul([62, 36]) +
      C([62, 42], [62, 62]) +
      G([o.w ? 18 : 26, 72], [o.w ? 28 : 34, 64], [o.w ? 96 : 90, 64], [o.w ? 106 : 98, 72]) +
      T([88, 148], [150, 148]);
  } else {
    const pv = [46, 30],
      e = [o.w ? 134 : 124, 44];
    s +=
      T([46, 160], [46, 30]) +
      T([46, 146], [88, 146]) +
      (o.pa ? Tc(`M46 30Q${e[0] - 20} 6 ${e[0]} ${e[1]}`) : T(pv, e)) +
      T(pv, [30, 58]) +
      plate([28, 62], 17) +
      (o.pa ? plate([31, 65], 12) : '') +
      `<circle class="dLh" cx="46" cy="30" r="5"/>` +
      G([e[0], e[1] - 2], [e[0] - 3, e[1] + 22]);
  }
  return s + T([86, 112], [86, 126]) + pad([66, 106], [104, 106], 10) + pad([62, 126], [114, 126], 12);
}
/* Leg extension / leg curl assis : curl = rouleau derrière le mollet */
export function legx(o = {}) {
  let s = base(26, 212);
  const k = o.k;
  s += T([104, 128], [104, 160]);
  if (k) s += tower(18, 26, 36, k) + T([54, 140], [104, 140]);
  else s += T([40, 160], [40, 110]) + T([40, 110], [66, 110]);
  s += pad([70, 104], [58, 48], 13) + pad([66, 116], [136, 116], 12);
  const kn = [140, 112];
  s += `<circle class="dLh" cx="${kn[0]}" cy="${kn[1]}" r="5"/>` + T([150, 160], kn);
  if (o.curl) {
    s += T(kn, [166, 138]) + pad([150, 96], [178, 96], 10) + pad([158, 146], [178, 132], 13);
  } else {
    s += T(kn, [150, 150]) + pad([140, 152], [168, 152], 12);
  }
  if (!k) s += T(kn, [176, 98]) + plate([182, 92], 16);
  return s + G([110, 126], [110, 138]);
}
/* Presse inclinée 45° (traîneau sur rails) */
export function press45(o = {}) {
  let s =
    base(22, 218) +
    T([80, 150], [204, 40]) +
    T([204, 40], [204, 160]) +
    T([144, 96], [144, 160]) +
    T([42, 160], [56, 144]) +
    T([86, 160], [78, 145]);
  s += pad([62, 140], [34, 104], 13) + pad([52, 142], [88, 130], 12);
  const sx = o.sx ?? 168,
    sy = 78 - (sx - 168) * 0.9;
  s += `<g transform="rotate(-41.6 ${sx} ${sy})"><rect class="dK" x="${sx - 24}" y="${sy - 7}" width="48" height="14" rx="3"/></g>`;
  s += `<g transform="rotate(48.4 ${sx - 26} ${sy + 2})"><rect class="dK" x="${sx - 30}" y="${sy - 22}" width="8" height="${o.small ? 26 : 46}" rx="2"/></g>`;
  return s + T([sx + 8, sy - 12], [sx + 20, sy - 2]) + plate([sx + 24, sy + 3], 15);
}

/* — Machines guidées (colonne) et postes à poulie — */
export function fly(k) {
  return (
    tower(16, 26, 36, k) +
    base(24, 180) +
    T([52, 148], [120, 148]) +
    T([120, 129], [120, 160]) +
    T([52, 92], [86, 92]) +
    T([52, 32], [110, 32]) +
    Tc('M110 32Q132 32 130 50') +
    `<circle class="dLh" cx="110" cy="32" r="5"/>` +
    pad([90, 116], [90, 56], 12) +
    pad([96, 123], [146, 123], 12) +
    pad([130, 96], [130, 48], 11)
  );
}
export function hip(abd, k) {
  let s = tower(98, 20, 44, k) + base(40, 200) + T([120, 132], [120, 160]);
  s += `<rect class="dPu" x="102" y="55" width="36" height="58" rx="10"/><rect class="dP" x="102" y="52" width="36" height="58" rx="10"/>`;
  s += `<rect class="dPu" x="88" y="119" width="64" height="12" rx="6"/><rect class="dP" x="88" y="116" width="64" height="12" rx="6"/>`;
  const xs = abd ? [70, 170] : [102, 138];
  s +=
    T([xs[0], 130], [xs[0], 146]) +
    T([xs[1], 130], [xs[1], 146]) +
    `<rect class="dPu" x="${xs[0] - 6}" y="99" width="12" height="34" rx="6"/><rect class="dP" x="${xs[0] - 6}" y="96" width="12" height="34" rx="6"/><rect class="dPu" x="${xs[1] - 6}" y="99" width="12" height="34" rx="6"/><rect class="dP" x="${xs[1] - 6}" y="96" width="12" height="34" rx="6"/>`;
  return s + T([xs[0], 146], [120, 146], [xs[1], 146]);
}
export function crunchM(k) {
  return (
    tower(16, 26, 36, k) +
    base(24, 206) +
    T([52, 140], [104, 140]) +
    T([104, 126], [104, 160]) +
    pad([76, 120], [132, 120], 12) +
    pad([82, 116], [72, 56], 13) +
    T([52, 34], [96, 34]) +
    `<circle class="dLh" cx="96" cy="34" r="5"/>` +
    T([96, 34], [124, 58]) +
    pad([114, 50], [134, 76], 12) +
    G([128, 44], [138, 62])
  );
}
export function backx(k) {
  return (
    tower(16, 26, 36, k) +
    base(24, 206) +
    T([52, 140], [104, 140]) +
    T([104, 126], [104, 160]) +
    pad([76, 120], [132, 120], 12) +
    box(136, 140, 20, 8, 3) +
    T([146, 148], [146, 160]) +
    T([52, 104], [84, 104]) +
    pad([84, 116], [74, 62], 13) +
    T([84, 104], [62, 48]) +
    pad([48, 46], [70, 46], 13) +
    `<circle class="dLh" cx="84" cy="104" r="5"/>`
  );
}
export function assist(k) {
  return (
    tower(16, 22, 36, k) +
    base(24, 214) +
    T([52, 30], [150, 30], [150, 160]) +
    G([136, 26], [160, 26]) +
    T([110, 60], [150, 60]) +
    G([118, 92], [150, 92]) +
    T([52, 120], [90, 120]) +
    pad([70, 116], [120, 116], 12) +
    box(120, 146, 30, 8, 3)
  );
}
export function calfS(k) {
  return (
    tower(16, 22, 36, k) +
    base(24, 206) +
    T([52, 30], [110, 30]) +
    `<circle class="dLh" cx="110" cy="30" r="5"/>` +
    T([110, 30], [116, 70]) +
    pad([104, 72], [132, 72], 12) +
    G([120, 66], [140, 58]) +
    box(96, 146, 40, 10, 3) +
    T([52, 152], [96, 152])
  );
}
