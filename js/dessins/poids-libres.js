/* Fluxe Suivi — Dessins des exercices aux poids libres, au poids du corps et à la poulie (avec silhouette). */
import {R, go, T, pad, plate, G, C, pul, box, F, fig, FF, bb, db, dbV, dbH, kb, bench, mat, ctow} from './pieces.js';
import {add} from './registre.js';

/* Pectoraux */
add('Développé couché', () => {
  const f = F(150, 110, -90, 75, -5, 70, -10, 180, 180, 184, 178);
  return T([86, 160], [86, 58]) + G([80, 60], [86, 66]) + bench(70, 162, 121) + fig(f) + bb(f.hN);
});
add('Développé couché haltères', () => {
  const f = F(150, 110, -90, 75, -5, 70, -10, 178, 178, 182, 182);
  return bench(70, 162, 121) + f.far + db(f.hF, 1) + f.mid + f.near + db(f.hN);
});
add('Développé incliné barre', () => {
  const f = F(140, 116, -135, 85, 10, 80, 8, 180, 180, 184, 178);
  return (
    T([108, 160], [100, 36]) +
    G([92, 40], [100, 46]) +
    T([140, 124], [140, 160]) +
    T([140, 160], [78, 160]) +
    pad([120, 124], [160, 124], 12) +
    pad(go([140, 124], -135, -4), go([140, 124], -135, 62), 13) +
    fig(f) +
    bb(f.hN)
  );
});
add('Développé incliné haltères', () => {
  const f = F(140, 116, -135, 85, 10, 80, 8, 178, 178, 182, 182);
  return (
    T([140, 124], [140, 160]) +
    T([140, 160], [78, 160]) +
    pad([120, 124], [160, 124], 12) +
    pad(go([140, 124], -135, -4), go([140, 124], -135, 62), 13) +
    f.far +
    db(f.hF, 1) +
    f.mid +
    f.near +
    db(f.hN)
  );
});
add('Développé décliné', () => {
  const f = F(150, 100, -74, 55, -30, 50, -35, 180, 180, 184, 178);
  return (
    T([86, 160], [86, 62]) +
    G([80, 64], [86, 70]) +
    T([100, 124], [100, 160]) +
    T([160, 112], [160, 160]) +
    pad([60, 120], [166, 108], 12) +
    pad([170, 124], [184, 124], 10) +
    fig(f) +
    bb(f.hN)
  );
});
add('Pompes', () => {
  const f = F(124, 124, 116, -64, -64, -66, -66, 4, -6, 0, 0, {toe: false});
  return mat() + fig(f);
});
add('Écarté poulie', () => {
  const f = FF(120, {aL: [96, 92], aR: [96, 92], lg: 14});
  return (
    `<rect class="dK" x="14" y="20" width="22" height="140" rx="5"/><rect class="dK" x="204" y="20" width="22" height="140" rx="5"/>` +
    pul([38, 64]) +
    pul([202, 64]) +
    C([38, 64], f.hL) +
    C([202, 64], f.hR) +
    f.s +
    G([f.hL[0], f.hL[1] - 8], [f.hL[0], f.hL[1] + 8]) +
    G([f.hR[0], f.hR[1] - 8], [f.hR[0], f.hR[1] + 8])
  );
});
add('Écarté poulie vis-à-vis', () => {
  const f = FF(120, {aL: [40, 60], aR: [40, 60], lg: 14});
  return (
    `<rect class="dK" x="14" y="16" width="22" height="144" rx="5"/><rect class="dK" x="204" y="16" width="22" height="144" rx="5"/>` +
    pul([38, 26]) +
    pul([202, 26]) +
    C([38, 26], f.hL) +
    C([202, 26], f.hR) +
    f.s +
    G([f.hL[0] - 6, f.hL[1]], [f.hL[0] + 6, f.hL[1]]) +
    G([f.hR[0] - 6, f.hR[1]], [f.hR[0] + 6, f.hR[1]])
  );
});
/* Dos */
add('Tractions', () => {
  const f = F(112, 98, 180, 20, -50, 25, -55, 150, 200, 140, 200);
  return T([60, 12], [196, 12]) + T([190, 12], [190, 160]) + fig(f);
});
add('Rowing barre', () => {
  const f = F(100, 90, 125, 18, -12, 12, -8, -26, 0, -32, 4);
  return fig(f) + bb(f.hN);
});
add('Soulevé de terre', () => {
  const f = F(100, 112, 125, 72, -14, 68, -18, 2, 0, 0, 0);
  return fig(f) + bb([f.hN[0], 141]);
});
add('Rowing haltère unilatéral', () => {
  const f = F(98, 88, 96, 0, -90, 5, 0, 30, -30, -22, 0, {toe: false});
  return bench(54, 170, 124) + fig(f) + db(f.hN);
});
add('Shrugs haltères', () => {
  const f = FF(120, {aL: [10, 0], aR: [10, 0]});
  return f.s + dbV([f.hL[0], f.hL[1] + 2]) + dbV([f.hR[0], f.hR[1] + 2]);
});
add('Hyperextension (banc lombaires)', () => {
  const f = F(114, 104, 135, -45, -45, -45, -45, 60, -60, 70, -70, {toe: false});
  return (
    T([60, 160], [90, 140], [140, 110]) +
    T([140, 110], [140, 160]) +
    pad([104, 124], [130, 98], 13) +
    pad([56, 150], [74, 140], 9) +
    box(46, 150, 24, 8, 3) +
    fig(f)
  );
});
/* Épaules */
add('Développé militaire', () => {
  const f = F(120, 101, 180, -4, 2, 4, -2, 166, 176, 168, 176, {k: 0.82});
  return fig(f) + bb(f.hN, 13);
});
add('Élévations latérales', () => {
  const f = FF(120, {aL: [86, 88], aR: [86, 88]});
  return f.s + db(f.hL) + db(f.hR);
});
add('Oiseau', () => {
  const f = FF(120, {hy: 96, tl: 18, head: [120, 82], aL: [80, 84], aR: [80, 84], lg: 10, kn: 3});
  return f.s + db(f.hL) + db(f.hR);
});
add('Développé épaules haltères', () => {
  const f = FF(120, {aL: [90, 180], aR: [90, 180]});
  return f.s + dbH(f.hL) + dbH(f.hR);
});
add('Élévations frontales', () => {
  const f = F(120, 88, 180, -4, 2, 4, -2, 8, 4, 90, 90);
  return f.far + db(f.hF, 1) + f.mid + f.near + db(f.hN);
});
add('Face pull', () => {
  const f = F(112, 88, 180, -6, 2, 8, -2, 100, -150, 96, -150);
  return ctow(200, 50) + C([198, 50], f.hN) + fig(f) + G([f.hN[0], f.hN[1] - 8], [f.hN[0], f.hN[1] + 8]);
});
/* Bras */
add('Curl barre', () => {
  const f = F(118, 88, 180, -4, 2, 4, -2, 6, 96, 4, 100);
  return fig(f) + bb(f.hN, 16);
});
add('Curl haltères', () => {
  const f = F(118, 88, 180, -4, 2, 4, -2, 4, 6, 4, 112);
  return f.far + db(f.hF, 1) + f.mid + f.near + db(f.hN);
});
add('Curl marteau', () => {
  const f = F(118, 88, 180, -4, 2, 4, -2, 4, 6, 4, 112);
  return f.far + f.mid + f.near + dbV(f.hN);
});
add('Barre au front', () => {
  const f = F(150, 110, -90, 75, -5, 70, -10, 190, -80, 194, -84);
  return bench(70, 162, 121) + fig(f) + bb(f.hN, 16);
});
add('Curl pupitre (Larry Scott)', () => {
  const f = F(96, 120, 172, 85, 0, 80, 0, 60, 166, 62, 160);
  return (
    T([140, 160], [140, 108]) +
    pad([112, 92], [146, 112], 12) +
    T([96, 126], [96, 160]) +
    pad([76, 126], [116, 126], 11) +
    fig(f) +
    bb(f.hN, 15)
  );
});
add('Curl concentré', () => {
  const f = F(96, 118, 140, 88, -4, 80, 0, 10, 16, 8, 150);
  return bench(56, 130, 128) + fig(f) + db(f.hN);
});
add('Extension triceps nuque haltère', () => {
  const f = F(120, 100, 180, -4, 2, 4, -2, 172, -26, 176, -30, {k: 0.86});
  return f.far + f.mid + f.near + dbV(f.hN);
});
add('Curl poignets', () => {
  const f = F(92, 118, 150, 88, 0, 86, 0, 40, 86, 36, 86);
  return bench(52, 128, 128) + fig(f) + bb(f.hN, 14);
});
add('Triceps poulie', () => {
  const f = F(112, 88, 172, -6, 2, 8, -2, 6, 30, 4, 26);
  return ctow(196, 28) + C([194, 28], f.hN) + fig(f) + G([f.hN[0] - 6, f.hN[1]], [f.hN[0] + 8, f.hN[1]]);
});
add('Dips', () => {
  const f = F(120, 92, 170, 10, -70, 14, -74, 2, 0, 0, 0, {toe: false});
  return T([70, 105], [176, 105]) + T([84, 105], [84, 160]) + T([164, 105], [164, 160]) + fig(f);
});
add('Curl poulie basse', () => {
  const f = F(112, 88, 180, -6, 2, 8, -2, 4, 150, 4, 150);
  return ctow(196, 150) + C([194, 150], f.hN) + fig(f) + G([f.hN[0] - 6, f.hN[1]], [f.hN[0] + 8, f.hN[1]]);
});
add('Kickback triceps poulie', () => {
  const f = F(110, 88, 120, 14, -6, 8, -4, 30, 10, -50, -90);
  return ctow(196, 150) + C([194, 150], f.hN) + fig(f);
});
/* Jambes */
add('Squat', () => {
  const f = F(100, 123, 145, 88, -18, 85, -20, -56, 124, -60, 121);
  return fig(f) + bb([f.s[0] - 12, f.s[1] + 4], 16);
});
add('Front squat', () => {
  const f = F(100, 122, 160, 88, -16, 85, -18, 86, -115, 88, -115);
  return fig(f) + bb([f.s[0] + 16, f.s[1] + 6], 15);
});
add('Fentes', () => {
  const f = F(118, 112, 180, -30, -80, 70, 0, -30, 60, -34, 60);
  return fig(f);
});
add('Fentes bulgares', () => {
  const f = F(124, 110, 176, -22, -100, 72, 0, 2, 0, 0, 0, {toe: false});
  return bench(36, 100, 122) + f.far + db(f.hF, 1) + f.mid + f.near + db(f.hN);
});
add('Step-up', () => {
  const f = F(112, 88, 180, -10, 0, 75, -10, 6, 0, -4, 0);
  return box(126, 134, 72, 26, 5) + fig(f);
});
add('Soulevé de terre roumain', () => {
  const f = F(98, 88, 110, 6, -6, 3, -4, 2, 0, 0, 0);
  return fig(f) + bb(f.hN);
});
add('Good morning', () => {
  const f = F(98, 88, 100, 6, -8, 3, -6, -60, 140, -64, 136);
  return fig(f) + bb([f.s[0] - 2, f.s[1] - 6]);
});
/* Fessiers */
add('Hip thrust', () => {
  const f = F(128, 110, -90, 70, -5, 66, -8, 120, 90, 124, 86);
  return bench(40, 92, 116) + fig(f) + bb([128, 92]);
});
add('Kickback fessier poulie', () => {
  const f = F(112, 90, 170, -40, -10, 4, 0, 60, 40, 56, 40);
  return ctow(196, 150) + C([194, 150], f.fF) + fig(f);
});
/* Abdos */
add('Crunch', () => {
  const f = F(112, 150, -115, 150, 20, 146, 22, -150, 60, -146, 58);
  return mat() + fig(f);
});
add('Gainage', () => {
  const f = F(121, 139, 104.5, -75.5, -75.5, -76, -76, 4, 90, 0, 90, {toe: false});
  return mat() + fig(f);
});
add('Relevé de jambes', () => {
  const f = F(120, 110, 180, 90, 90, 90, 90, 180, 180, 180, 180, {toe: false});
  return T([60, 18], [196, 18]) + T([190, 18], [190, 160]) + fig(f);
});
add('Crunch poulie', () => {
  const f = F(110, 122, 140, 0, -90, 0, -90, 170, -60, 166, -64, {toe: false});
  return ctow(196, 26) + C([194, 26], f.hN) + mat(50, 190) + fig(f);
});
add('Roue abdominale', () => {
  const f = F(100, 118, 110, -20, -90, -20, -90, 50, 50, 48, 50, {toe: false});
  return (
    mat() +
    fig(f) +
    `<circle class="dK" cx="${R(f.hN[0])}" cy="147" r="13"/><circle class="dLh" cx="${R(f.hN[0])}" cy="147" r="4"/>`
  );
});
add('Russian twist', () => {
  const f = F(110, 148, -150, 130, 60, 126, 62, 100, 130, 96, 126, {toe: false});
  return mat() + fig(f) + plate(f.hN, 13);
});
add('Relevé de genoux chaise romaine', () => {
  const f = F(108, 104, 180, 100, 0, 96, 0, 0, 90, 0, 90, {toe: false});
  return (
    T([86, 160], [86, 36]) +
    T([86, 150], [150, 150]) +
    pad([94, 108], [94, 52], 12) +
    pad([90, 92], [140, 92], 10) +
    G([140, 86], [146, 92]) +
    f.far +
    f.mid +
    f.near
  );
});
/* Corps entier et haltérophilie */
add('Arraché (snatch)', () => {
  const f = F(104, 128, 165, 88, -18, 84, -22, 172, 180, 176, 180, {k: 0.8});
  return fig(f) + bb(f.hN, 13);
});
add('Épaulé (power clean)', () => {
  const f = F(110, 102, 168, 40, -30, 36, -26, 86, -115, 88, -115, {k: 0.92});
  return fig(f) + bb([f.s[0] + 15, f.s[1] + 6], 15);
});
add('Épaulé-jeté', () => {
  const f = F(116, 110, 180, -40, -26, 48, 0, 180, 180, 182, 180, {k: 0.8});
  return fig(f) + bb(f.hN, 13);
});
add('Push press', () => {
  const f = F(116, 108, 176, 26, -24, 22, -20, 140, 176, 144, 172, {k: 0.82});
  return fig(f) + bb(f.hN, 15);
});
add('Thruster', () => {
  const f = F(100, 122, 158, 88, -16, 85, -18, 86, -115, 88, -115);
  return f.far + f.mid + f.near + db([f.s[0] + 13, f.s[1] - 3]);
});
add('Kettlebell swing', () => {
  const f = F(108, 90, 172, -4, 8, 8, 4, 88, 92, 90, 90);
  return fig(f) + kb(f.hN);
});
add('Farmer walk', () => {
  const f = F(120, 90, 180, -24, -8, 22, 4, 2, 0, -2, 0);
  return f.far + kb(f.hF) + f.mid + f.near + kb(f.hN);
});
add('Pull-over poulie', () => {
  const f = F(100, 88, 150, -6, 4, 4, 0, 128, 128, 124, 124);
  return ctow(200, 24) + C([198, 24], f.hN) + fig(f) + G([f.hN[0] - 6, f.hN[1] + 4], [f.hN[0] + 6, f.hN[1] - 4]);
});
