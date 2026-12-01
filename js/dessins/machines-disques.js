/* Fluxe Suivi — Dessins des machines à disques et à colonne : Hammer Strength, Select, Life Fitness Insignia, Panatta. */
import {T, Tc, pad, plate, G, box, base, tower, lever, gripV} from './pieces.js';
import {press, row, pull, legx, press45, fly, hip, crunchM, backx, assist, calfS} from './gabarits.js';
import {add} from './registre.js';

/* — Hammer Strength à disques — */
add('Développé couché Iso-Lateral', () => press({b: 10, h: [154, 86]}));
add('Développé incliné Iso-Lateral', () => press({b: 28, h: [148, 66]}));
add('Développé super incliné Iso-Lateral', () => press({b: 40, h: [138, 52], pv: [90, 22]}));
add('Développé décliné Iso-Lateral', () => press({b: 4, h: [156, 104], pv: [96, 34]}));
add(
  'Pectoraux écartés Iso-Lateral (Wide Chest)',
  () => press({b: 12, h: [160, 80], pv: [86, 22]}) + G([150, 72], [170, 72])
);
add('Développé épaules Iso-Lateral', () => press({b: 6, h: [118, 40], pv: [64, 30]}));
add('Pullover machine', () => {
  const pv = [92, 62];
  return (
    base(26, 200) +
    T([96, 124], [96, 160]) +
    T([44, 160], [44, 62], pv) +
    pad([70, 115], [60, 52], 13) +
    pad([66, 121], [124, 121], 12) +
    T(pv, [118, 28]) +
    pad([108, 30], [130, 22], 11) +
    T(pv, [46, 84]) +
    plate([40, 90], 17) +
    `<circle class="dLh" cx="92" cy="62" r="5"/>`
  );
});
add('Tirage vertical Iso-Lateral', () => pull({}));
add('Tirage large Iso-Lateral (Wide Pulldown)', () => pull({w: 1}));
add('Rowing haut Iso-Lateral (High Row)', () => row({h: [164, 58]}));
add('Rowing Iso-Lateral', () => row({h: [168, 84]}));
add('Rowing bas Iso-Lateral (Low Row)', () => row({h: [170, 110], pv: [186, 40]}));
add('Rowing D.Y. Iso-Lateral', () => row({h: [170, 98], pv: [190, 30]}) + G([164, 98], [176, 98]));
add(
  'Rowing T-Bar',
  () =>
    base(24, 214) +
    T([60, 160], [150, 96]) +
    pad([142, 96], [176, 66], 14) +
    T([150, 96], [150, 160]) +
    T([40, 160], [188, 104]) +
    G([180, 94], [196, 112]) +
    T([150, 122], [168, 116]) +
    plate([174, 114], 18) +
    `<circle class="dLh" cx="40" cy="160" r="5"/>`
);
add(
  'Shrug assis/debout machine',
  () =>
    base(26, 214) +
    box(60, 148, 96, 12, 3) +
    T([48, 160], [48, 40], [120, 40]) +
    lever([48, 40], [146, 118], {side: 1, at: 0.62, off: 22}) +
    gripV([146, 118]) +
    T([182, 160], [182, 96])
);
add(
  'Élévations latérales machine',
  () =>
    base(26, 212) +
    T([104, 126], [104, 160]) +
    pad([76, 120], [132, 120], 12) +
    pad([144, 110], [150, 60], 13) +
    T([150, 96], [150, 160]) +
    T([44, 160], [44, 44], [96, 44]) +
    lever([96, 44], [120, 72], {side: 1, at: 0.5, off: -28, r: 16}) +
    pad([112, 62], [136, 82], 11)
);
add(
  'Curl biceps assis',
  () =>
    base(26, 212) +
    T([104, 126], [104, 160]) +
    pad([76, 120], [130, 120], 12) +
    T([150, 160], [150, 92]) +
    pad([128, 98], [164, 80], 13) +
    `<circle class="dLh" cx="168" cy="78" r="5"/>` +
    lever([168, 78], [150, 42], {side: 1, at: -0.6, off: 2, r: 17}) +
    G([146, 36], [158, 48])
);
add(
  'Dips assis machine',
  () =>
    base(26, 206) +
    T([92, 124], [92, 160]) +
    pad([64, 118], [124, 118], 12) +
    pad([68, 114], [56, 52], 13) +
    T([42, 160], [42, 40], [92, 40]) +
    lever([92, 40], [136, 122], {side: 1, at: 0.45, off: 18}) +
    G([132, 120], [148, 120])
);
add(
  'Squat Smith machine',
  () =>
    base(26, 214) +
    T([110, 160], [110, 18]) +
    T([130, 160], [130, 18]) +
    T([104, 18], [136, 18]) +
    T([104, 74], [150, 74]) +
    plate([158, 74], 19) +
    T([110, 92], [122, 92]) +
    pad([60, 126], [170, 126], 12) +
    T([72, 132], [72, 160]) +
    T([158, 132], [158, 160])
);
add('Presse à cuisses linéaire', () => press45({}));
add('Mollets presse', () => press45({sx: 182, small: 1}));
add(
  'Presse à cuisses Iso-Lateral',
  () =>
    base(22, 218) +
    T([52, 160], [60, 128], [120, 128]) +
    pad([56, 128], [110, 128], 12) +
    pad([58, 124], [36, 72], 13) +
    T([196, 160], [196, 126]) +
    `<circle class="dLh" cx="196" cy="126" r="5"/>` +
    T([196, 126], [156, 82]) +
    `<g transform="rotate(-20 150 98)"><rect class="dK" x="146" y="70" width="8" height="52" rx="2"/></g>` +
    T([178, 106], [192, 94]) +
    plate([196, 90], 16)
);
add(
  'V-Squat',
  () =>
    base(22, 218) +
    `<g transform="rotate(-12 126 150)"><rect class="dK" x="96" y="146" width="62" height="8" rx="3"/></g>` +
    T([198, 160], [198, 132]) +
    `<circle class="dLh" cx="198" cy="132" r="5"/>` +
    T([198, 132], [112, 62]) +
    pad([96, 70], [126, 52], 12) +
    pad([86, 46], [110, 42], 10) +
    T([140, 85], [150, 72]) +
    plate([154, 68], 17) +
    G([118, 38], [118, 58])
);
add(
  'Hack squat',
  () =>
    base(22, 218) +
    T([62, 40], [178, 152]) +
    T([62, 40], [62, 160]) +
    T([110, 86], [110, 160]) +
    `<g transform="rotate(44 106 78)"><rect class="dK" x="84" y="72" width="44" height="14" rx="3"/></g>` +
    pad([98, 98], [124, 72], 13) +
    pad([96, 62], [114, 46], 10) +
    `<g transform="rotate(-18 176 146)"><rect class="dK" x="154" y="142" width="46" height="8" rx="3"/></g>` +
    T([90, 72], [80, 58]) +
    plate([76, 54], 15)
);
add(
  'Belt squat',
  () =>
    base(22, 218) +
    box(70, 144, 92, 16, 3) +
    T([200, 160], [200, 128]) +
    `<circle class="dLh" cx="200" cy="128" r="5"/>` +
    T([200, 128], [108, 96]) +
    `<path class="dC" d="M116 99V128"/>` +
    pad([100, 130], [132, 130], 8) +
    T([150, 114], [150, 104]) +
    plate([150, 98], 16) +
    T([182, 160], [182, 70]) +
    G([170, 66], [192, 66])
);
add(
  'Pendulum squat',
  () =>
    base(22, 218) +
    T([50, 160], [50, 22], [96, 22]) +
    `<circle class="dLh" cx="96" cy="22" r="5"/>` +
    T([96, 22], [124, 110]) +
    pad([110, 118], [132, 72], 13) +
    pad([112, 64], [134, 56], 10) +
    T([110, 64], [84, 50]) +
    plate([78, 46], 16) +
    `<g transform="rotate(-16 160 148)"><rect class="dK" x="134" y="144" width="52" height="8" rx="3"/></g>` +
    T([160, 148], [160, 160])
);
add('Leg extension machine', () => legx({}));
add(
  'Leg curl à genoux Iso-Lateral',
  () =>
    base(24, 214) +
    T([96, 160], [96, 128]) +
    pad([70, 124], [122, 124], 13) +
    T([150, 160], [150, 88]) +
    pad([126, 80], [170, 58], 13) +
    G([170, 56], [184, 64]) +
    `<circle class="dLh" cx="96" cy="128" r="5"/>` +
    T([96, 128], [52, 100]) +
    pad([40, 92], [62, 104], 11) +
    T([74, 114], [66, 90]) +
    plate([64, 84], 16)
);
add(
  'Mollets assis',
  () =>
    base(24, 214) +
    box(56, 112, 58, 10, 5) +
    T([84, 122], [84, 160]) +
    box(150, 146, 22, 14, 3) +
    T([196, 160], [196, 104]) +
    `<circle class="dLh" cx="196" cy="104" r="5"/>` +
    T([196, 104], [118, 96]) +
    pad([120, 104], [150, 104], 12) +
    T([170, 100], [170, 86]) +
    plate([170, 80], 16) +
    pad([66, 108], [110, 108], 12)
);
add(
  'Tibial machine',
  () =>
    base(24, 214) +
    T([96, 126], [96, 160]) +
    pad([66, 120], [128, 120], 12) +
    pad([70, 116], [60, 56], 13) +
    T([128, 124], [170, 140]) +
    pad([150, 130], [176, 130], 10) +
    pad([160, 152], [184, 152], 10) +
    `<circle class="dLh" cx="170" cy="140" r="5"/>` +
    T([170, 140], [196, 112]) +
    plate([200, 106], 15)
);
add(
  'Nordic assisté',
  () =>
    base(24, 214) +
    T([70, 160], [70, 128], [166, 128], [166, 160]) +
    pad([76, 124], [150, 124], 13) +
    T([60, 128], [60, 108]) +
    pad([52, 104], [70, 104], 10) +
    pad([52, 118], [70, 118], 10) +
    T([166, 128], [190, 92]) +
    plate([194, 86], 14)
);
add(
  'Glute drive',
  () =>
    base(22, 218) +
    box(40, 132, 60, 8, 3) +
    pad([44, 128], [96, 128], 12) +
    pad([50, 124], [36, 92], 13) +
    T([196, 160], [196, 108]) +
    `<circle class="dLh" cx="196" cy="108" r="5"/>` +
    T([196, 108], [110, 104]) +
    pad([102, 112], [136, 112], 12) +
    T([160, 106], [160, 90]) +
    plate([160, 84], 16) +
    box(140, 150, 40, 10, 3)
);
add(
  'Reverse hyper',
  () =>
    base(24, 214) +
    T([70, 160], [70, 92]) +
    T([150, 160], [150, 92]) +
    pad([60, 92], [160, 92], 13) +
    G([166, 90], [176, 108]) +
    `<circle class="dLh" cx="70" cy="104" r="5"/>` +
    T([70, 104], [44, 150]) +
    pad([34, 150], [56, 150], 10) +
    T([52, 132], [34, 120]) +
    plate([30, 118], 15)
);
add(
  'Crunch obliques',
  () =>
    base(24, 212) +
    T([110, 126], [110, 160]) +
    pad([80, 120], [140, 120], 12) +
    pad([88, 116], [78, 58], 13) +
    T([60, 160], [60, 40], [110, 40]) +
    lever([110, 40], [146, 76], {side: 1, at: 0.4, off: -22, r: 16}) +
    pad([132, 66], [156, 90], 12)
);

/* — Hammer Strength Select (colonne) — */
add('Tirage vertical Select', () => pull({k: 'sel'}));
add('Leg extension Select', () => legx({k: 'sel'}));
add('Abducteurs Select', () => hip(1, 'sel'));
add('Crunch abdominal Select', () => crunchM('sel'));

/* — Life Fitness Insignia (colonne) — */
add('Presse pectorale Insignia', () => press({k: 'ins', b: 8}));
add('Papillon / oiseau Insignia', () => fly('ins'));
add('Tirage vertical Insignia', () => pull({k: 'ins'}));
add('Extension lombaires Insignia', () => backx('ins'));
add(
  'Élévations latérales Insignia',
  () =>
    tower(16, 26, 36, 'ins') +
    base(24, 206) +
    T([52, 140], [104, 140]) +
    T([104, 126], [104, 160]) +
    pad([76, 120], [132, 120], 12) +
    pad([80, 116], [70, 56], 13) +
    T([52, 34], [100, 34]) +
    `<circle class="dLh" cx="100" cy="34" r="5"/>` +
    T([100, 34], [124, 72]) +
    pad([116, 62], [138, 84], 11)
);
add(
  'Curl biceps Insignia',
  () =>
    tower(16, 26, 36, 'ins') +
    base(24, 206) +
    T([52, 140], [100, 140]) +
    T([100, 126], [100, 160]) +
    pad([72, 120], [126, 120], 12) +
    T([150, 160], [150, 92]) +
    pad([128, 98], [164, 80], 13) +
    T([52, 34], [168, 34], [168, 78]) +
    `<circle class="dLh" cx="168" cy="78" r="5"/>` +
    T([168, 78], [152, 42]) +
    G([146, 38], [160, 46])
);
add('Dips / tractions assistés Insignia', () => assist('ins'));
add('Leg extension Insignia', () => legx({k: 'ins'}));
add('Leg curl Insignia', () => legx({k: 'ins', curl: 1}));
add('Mollets Insignia', () => calfS('ins'));
add(
  'Fessiers Insignia',
  () =>
    tower(16, 26, 36, 'ins') +
    base(24, 214) +
    T([52, 150], [150, 150]) +
    box(110, 146, 40, 10, 3) +
    T([150, 160], [150, 70]) +
    pad([130, 90], [158, 64], 13) +
    G([154, 60], [176, 60]) +
    `<circle class="dLh" cx="128" cy="112" r="5"/>` +
    T([52, 34], [128, 34], [128, 112]) +
    T([128, 112], [86, 124]) +
    pad([78, 116], [90, 138], 11)
);
add('Abducteurs Insignia', () => hip(1, 'ins'));
add('Adducteurs Insignia', () => hip(0, 'ins'));
add('Crunch abdominal Insignia', () => crunchM('ins'));

/* — Panatta Freeweight Special — */
add('Tirage vertical convergent (Super Lat Machine)', () => pull({pa: 1}));
add('Rowing bas (Super Low Row)', () => row({h: [170, 108], pv: [188, 40], pa: 1}));
add('Développé vertical (Super Vertical Chest Press)', () => press({b: 8, h: [154, 84], pa: 1}));
add('Développé incliné (Super Inclined Chest Press)', () => press({b: 30, h: [146, 62], pa: 1}));
add('Développé décliné (Super Declined Chest Press)', () => press({b: 4, h: [156, 104], pv: [96, 34], pa: 1}));
add('Rowing haut (Super High Row)', () => row({h: [164, 56], pa: 1}));
add('Rowing puissance (Super Power Row)', () => row({h: [170, 94], pv: [190, 28], pa: 1}) + G([162, 94], [178, 94]));
add(
  'Rowing (Super Rowing)',
  () =>
    base(24, 214) +
    T([60, 160], [150, 100]) +
    pad([140, 100], [174, 70], 14) +
    T([150, 100], [150, 160]) +
    Tc('M40 160Q120 150 188 104') +
    G([180, 94], [196, 112]) +
    T([140, 138], [156, 128]) +
    plate([160, 126], 18) +
    plate([164, 129], 12) +
    `<circle class="dLh" cx="40" cy="160" r="5"/>`
);
add('Pullover (Super Pullover)', () => {
  const pv = [92, 62];
  return (
    base(26, 200) +
    T([96, 124], [96, 160]) +
    T([44, 160], [44, 62], pv) +
    pad([70, 115], [60, 52], 13) +
    pad([66, 121], [124, 121], 12) +
    Tc('M92 62Q124 56 120 26') +
    pad([110, 30], [132, 22], 11) +
    T(pv, [46, 84]) +
    plate([40, 90], 17) +
    plate([43, 93], 12) +
    `<circle class="dLh" cx="92" cy="62" r="5"/>`
  );
});
add('Écarté bas (Super Lower Chest Flight)', () => press({b: 12, h: [150, 104], pv: [100, 140], pa: 1}));
add(
  'Développé horizontal multi (Super Horizontal Multi Press)',
  () => press({b: 14, h: [156, 90], pa: 1}) + G([146, 90], [166, 90])
);
add('Développé vertical multi (Super Vertical Multi Press)', () => press({b: 6, h: [116, 38], pv: [62, 30], pa: 1}));
