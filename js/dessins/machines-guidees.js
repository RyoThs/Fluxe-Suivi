/* Fluxe Suivi — Dessins des machines guidées (colonne), des postes à poulie et du cardio. */
import {T, Tc, pad, G, C, box, scr, base, tower, ctow} from './pieces.js';
import {press, row, pull, legx, fly, hip, crunchM, backx, assist, calfS} from './gabarits.js';
import {add} from './registre.js';

add('Pec deck (papillon)', () => fly('s'));
add(
  'Oiseau machine (reverse pec deck)',
  () =>
    tower(16, 26, 36, 's') +
    base(24, 190) +
    T([52, 148], [110, 148]) +
    T([110, 129], [110, 160]) +
    pad([86, 123], [136, 123], 12) +
    T([150, 160], [150, 104]) +
    pad([144, 110], [150, 56], 12) +
    T([52, 32], [100, 32]) +
    Tc('M100 32Q170 30 172 60') +
    `<circle class="dLh" cx="100" cy="32" r="5"/>` +
    G([172, 60], [172, 86])
);
add('Presse pectorale assise', () => press({k: 's', b: 8}));
add('Développé épaules machine', () => press({k: 's', b: 6, h: [118, 42]}));
add('Tirage vertical machine (Lat Pulldown)', () => pull({k: 's'}));
add('Tirage vertical', () => pull({k: 's', w: 1}));
add('Tractions assistées', () => assist('s'));
add('Rowing assis machine', () => row({k: 's', h: [166, 84]}));
add(
  'Tirage horizontal',
  () =>
    ctow(196, 140) +
    base(20, 214) +
    pad([40, 118], [140, 118], 12) +
    T([60, 124], [60, 160]) +
    T([124, 124], [124, 160]) +
    `<g transform="rotate(-20 168 136)"><rect class="dK" x="164" y="118" width="8" height="36" rx="2"/></g>` +
    C([194, 140], [176, 112]) +
    G([166, 104], [176, 112], [166, 120])
);
add('Extension lombaires machine', () => backx('s'));
add(
  'Curl machine',
  () =>
    tower(16, 26, 36, 's') +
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
add(
  'Extension triceps machine',
  () =>
    tower(16, 26, 36, 's') +
    base(24, 206) +
    T([52, 140], [100, 140]) +
    T([100, 126], [100, 160]) +
    pad([72, 120], [126, 120], 12) +
    pad([76, 116], [66, 58], 13) +
    T([150, 160], [150, 96]) +
    pad([128, 96], [162, 84], 13) +
    T([52, 34], [132, 34], [164, 82]) +
    `<circle class="dLh" cx="164" cy="82" r="5"/>` +
    T([164, 82], [176, 108]) +
    G([170, 110], [184, 104])
);
add('Crunch machine', () => crunchM('s'));
add(
  'Rotation du buste machine',
  () =>
    tower(150, 26, 40, 's') +
    base(30, 206) +
    T([96, 132], [96, 160]) +
    T([96, 148], [150, 148]) +
    `<rect class="dPu" x="70" y="121" width="56" height="12" rx="6"/><rect class="dP" x="70" y="118" width="56" height="12" rx="6"/>` +
    T([98, 118], [98, 60]) +
    `<ellipse class="dK" cx="98" cy="114" rx="22" ry="5"/>` +
    pad([84, 90], [112, 90], 12) +
    pad([80, 60], [116, 60], 10) +
    G([76, 70], [76, 84]) +
    G([120, 70], [120, 84])
);
add('Abducteurs machine', () => hip(1, 's'));
add('Adducteurs machine', () => hip(0, 's'));
add('Leg extension', () => legx({k: 's'}));
add('Leg curl assis', () => legx({k: 's', curl: 1}));
add('Leg curl', () => legx({curl: 1}));
add(
  'Leg curl allongé',
  () =>
    tower(16, 26, 36, 's') +
    base(24, 214) +
    T([52, 140], [90, 140]) +
    T([90, 110], [90, 160]) +
    T([170, 108], [170, 160]) +
    pad([70, 106], [110, 104], 13) +
    pad([110, 104], [184, 94], 13) +
    G([176, 82], [194, 82]) +
    `<circle class="dLh" cx="64" cy="100" r="5"/>` +
    T([52, 34], [64, 34], [64, 100]) +
    T([64, 100], [50, 82]) +
    pad([40, 76], [60, 76], 11)
);
add(
  'Presse à cuisses',
  () =>
    tower(194, 24, 34, 's') +
    base(20, 228) +
    T([40, 160], [50, 130], [120, 130]) +
    pad([46, 128], [108, 128], 12) +
    pad([50, 124], [32, 76], 13) +
    box(166, 74, 10, 62, 2) +
    T([176, 104], [194, 104]) +
    T([70, 150], [184, 150])
);
add('Mollets debout', () => calfS('s'));

/* — Cardio — */
const tread = inc => {
  const g = inc ? `transform="rotate(-8 120 146)"` : '';
  return (
    `<g ${g}><rect class="dK" x="24" y="138" width="180" height="15" rx="7.5"/><rect class="dS" x="34" y="138" width="150" height="3" rx="1.5"/><path class="dK" d="M162 138Q164 120 196 122L210 138Z"/></g>` +
    T([40, 152], [40, 160]) +
    T([196, 146], [196, 160]) +
    T([190, 128], [178, 58]) +
    G([180, 76], [130, 84]) +
    pad([150, 46], [200, 36], 22) +
    scr(160, 36, 30, 10).replace('rect', 'rect transform="rotate(-11 175 41)"')
  );
};
add('Tapis de course', () => tread(0));
add('Marche inclinée', () => tread(1) + '<path class="dC" d="M60 112L150 98"/>');
add(
  'PowerMill Climber',
  () =>
    base(30, 210) +
    `<path class="dK" d="M50 160L60 120H90V100H120V80H150V60H168L178 160Z"/>` +
    '<path class="dC2" d="M60 120H90V100H120V80H150V60H168"/>' +
    T([176, 150], [182, 40]) +
    pad([166, 30], [204, 24], 18) +
    G([150, 56], [176, 52]) +
    G([150, 70], [176, 66])
);
add(
  'Escalier (stepper)',
  () =>
    base(40, 200) +
    box(60, 140, 110, 20, 6) +
    T([150, 140], [150, 50]) +
    pad([134, 40], [176, 34], 18) +
    G([110, 72], [150, 64]) +
    `<g transform="rotate(-16 100 128)"><rect class="dK" x="76" y="124" width="46" height="8" rx="3"/></g><g transform="rotate(12 110 118)"><rect class="dL" x="90" y="114" width="40" height="7" rx="3"/></g>` +
    T([100, 128], [100, 140])
);
add(
  'Vélo droit',
  () =>
    base(50, 190) +
    `<circle class="dK" cx="92" cy="122" r="22"/><circle class="dLh" cx="92" cy="122" r="6"/>` +
    T([80, 160], [92, 122]) +
    T([92, 122], [86, 72]) +
    pad([72, 68], [102, 64], 10) +
    T([92, 122], [150, 92], [154, 56]) +
    pad([140, 54], [168, 50], 12) +
    G([152, 46], [172, 40]) +
    T([150, 160], [150, 108]) +
    T([92, 122], [104, 140])
);
add(
  'Vélo semi-allongé',
  () =>
    base(30, 210) +
    box(56, 130, 100, 12, 6) +
    pad([60, 108], [110, 108], 13) +
    pad([62, 104], [46, 58], 14) +
    T([84, 114], [84, 130]) +
    `<circle class="dK" cx="168" cy="118" r="20"/><circle class="dLh" cx="168" cy="118" r="6"/>` +
    T([156, 130], [180, 106]) +
    T([168, 138], [168, 160]) +
    T([130, 130], [146, 80]) +
    pad([138, 74], [160, 70], 10) +
    G([112, 102], [130, 96])
);
add(
  'Elliptique',
  () =>
    base(24, 216) +
    `<circle class="dK" cx="56" cy="128" r="22"/><circle class="dLh" cx="56" cy="128" r="6"/>` +
    T([56, 128], [170, 150]) +
    `<g transform="rotate(10 126 140)"><rect class="dL" x="110" y="136" width="34" height="7" rx="3"/></g>` +
    T([170, 160], [176, 64]) +
    T([176, 64], [150, 30]) +
    T([176, 64], [194, 40]) +
    G([146, 26], [156, 36]) +
    pad([164, 62], [196, 56], 14) +
    T([128, 138], [160, 96], [176, 76])
);
add(
  'Rameur',
  () =>
    base(16, 224) +
    T([30, 150], [190, 138]) +
    `<circle class="dK" cx="194" cy="118" r="24"/><circle class="dS" cx="194" cy="118" r="8"/>` +
    pad([84, 134], [112, 132], 10) +
    `<g transform="rotate(-50 160 130)"><rect class="dK" x="150" y="126" width="22" height="7" rx="3"/></g>` +
    C([170, 112], [140, 112]) +
    G([136, 104], [136, 120]) +
    T([30, 150], [30, 160]) +
    T([190, 142], [190, 160]) +
    T([178, 96], [184, 76]) +
    box(176, 62, 20, 14, 3)
);
add(
  'Assault bike',
  () =>
    base(30, 220) +
    `<circle class="dK" cx="176" cy="112" r="30"/><circle class="dW" cx="176" cy="112" r="22"/><path class="dC2" d="M176 90V134M154 112H198M160 96L192 128M192 96L160 128"/>` +
    T([60, 160], [96, 118], [86, 74]) +
    pad([72, 70], [102, 66], 11) +
    T([96, 118], [150, 160]) +
    T([96, 118], [146, 96]) +
    T([140, 104], [120, 40]) +
    G([110, 36], [130, 42]) +
    scr(150, 62, 14, 8)
);
add(
  'SkiErg',
  () =>
    box(96, 14, 48, 52, 6) +
    `<circle class="dS" cx="120" cy="40" r="11"/>` +
    T([120, 66], [120, 160]) +
    box(70, 150, 100, 10, 3) +
    C([108, 62], [96, 104]) +
    C([132, 62], [144, 104]) +
    G([96, 104], [96, 124]) +
    G([144, 104], [144, 124])
);
