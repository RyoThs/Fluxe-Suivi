/* Fluxe Suivi — Petites fonctions de calcul et de mise en forme, sans effet de bord. */
export const $ = q => document.querySelector(q);
export const esc = v =>
  String(v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const fmtDate = t => new Date(t).toLocaleDateString('fr-FR', {weekday: 'long', day: 'numeric', month: 'long'});
/* jour du téléphone « AAAA-MM-JJ » (toISOString donnerait le jour de Londres : la veille entre minuit et 1 h ou 2 h) */
export const jourLocal = (t = Date.now()) => {
  const d = new Date(t);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
export const norm = n => n.trim().toLowerCase();
export const dn = x => x.done !== false;
export const ok = x => dn(x) && !x.w; /* série de travail validée (hors échauffement) */
export const vol = s =>
  s.exercises.reduce((a, e) => (e.cardio ? a : a + e.sets.reduce((b, x) => b + (ok(x) ? +x.kg * +x.reps : 0), 0)), 0);
export const nset = s => s.exercises.reduce((a, e) => (e.cardio ? a : a + e.sets.filter(ok).length), 0);
export const e1 = x => +x.kg * (1 + +x.reps / 30); /* force estimée : sert seulement à la suggestion de charge */
/* Records : la série la plus LOURDE gagne (poids réellement soulevé) ; à poids égal, celle qui a le plus de répétitions */
export const mieux = (x, y) =>
  !y || (+x.kg || 0) > (+y.kg || 0) || ((+x.kg || 0) === (+y.kg || 0) && (+x.reps || 0) > (+y.reps || 0));
export const top = l => l.reduce((a, x) => (mieux(x, a) ? x : a), null);
export const fmt = n => Math.round(n).toLocaleString('fr-FR');
export const fmtT = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
export const mins = t => Math.max(0, Math.floor((Date.now() - t) / 60000));
export const cname = v =>
  String(v)
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim()
    .slice(0, 60); /* même règle que le nettoyage des données */
export const K = n => 'k:' + norm(n).slice(0, 60);
export const fmtN = n => String(Math.round(n * 100) / 100).replace('.', ',');
/* Disques à mettre de chaque côté d'une barre (20 kg par défaut), du plus lourd au plus léger.
   null si la charge est sous le poids de la barre ; [] pour la barre seule. */
const DISQUES = [25, 20, 15, 10, 5, 2.5, 1.25];
/**
 * Disques à mettre de chaque côté de la barre, du plus lourd au plus léger.
 * @param {number|string} kg charge totale
 * @param {number} [barre] poids de la barre
 * @returns {number[]|null} null si la charge est sous le poids de la barre
 */
export function parCote(kg, barre = 20) {
  kg = +kg;
  if (!(kg >= barre)) return null;
  let r = (kg - barre) / 2;
  const l = [];
  for (const d of DISQUES)
    while (r >= d - 1e-9) {
      l.push(d);
      r -= d;
    }
  return l;
}
/* Exercices faits avec une barre olympique de 20 kg (pour l'étiquette « Par côté ») */
export const BARRE = new Set([
  'Développé couché',
  'Développé incliné barre',
  'Développé décliné',
  'Rowing barre',
  'Soulevé de terre',
  'Développé militaire',
  'Push press',
  'Squat',
  'Front squat',
  'Soulevé de terre roumain',
  'Good morning',
  'Hip thrust',
  'Curl barre',
  'Arraché (snatch)',
  'Épaulé (power clean)',
  'Épaulé-jeté',
  'Thruster',
]);
