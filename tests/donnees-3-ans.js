/* Données d'essai « 3 ans de muscu » : 3 séances par semaine pendant 3 ans et demi (546 séances),
   6 exercices par séance, 1 série d'échauffement + 4 séries de travail, 1 pesée par semaine.
   C'est plus que ce que fait un pratiquant régulier : si l'appli tient ça, elle tient la vraie vie. */
const JOUR = 864e5;
const NOMS = ['Développé couché', 'Développé incliné haltères', 'Écarté poulie', 'Dips', 'Tirage vertical', 'Rowing barre', 'Tirage horizontal', 'Tractions', 'Squat', 'Presse à cuisses', 'Leg curl', 'Leg extension', 'Soulevé de terre', 'Mollets debout', 'Développé militaire', 'Élévations latérales', 'Curl barre', 'Curl marteau', 'Extension triceps poulie', 'Barre au front'];
function troisAns(maintenant = Date.now()) {
  const SEM = 182, sessions = [], corps = [];
  for (let w = 0; w < SEM; w++) {
    for (let k = 0; k < 3; k++) {
      const date = maintenant - ((SEM - w) * 7 - k * 2) * JOUR + 18 * 3600e3;
      const exercises = [];
      for (let e = 0; e < 6; e++) {
        const kg = 20 + ((e * 7 + w) % 60);
        exercises.push({ name: NOMS[(k * 6 + e) % NOMS.length], sets: [{ kg: String(kg / 2), reps: '12', done: true, w: true }, ...[0, 1, 2, 3].map(s => ({ kg: String(kg + s * 2.5), reps: String(10 - s), done: true }))] });
      }
      sessions.push({ id: 's' + w + '-' + k, date, dur: 55 + (w % 20), rt: 'r' + (k + 1), exercises });
    }
    corps.push({ t: maintenant - (SEM - w) * 7 * JOUR, kg: String(85 - w * 0.03) });
  }
  const routines = [1, 2, 3].map(r => ({ id: 'r' + r, name: 'Routine ' + r, exercises: NOMS.slice((r - 1) * 6, r * 6), sets: NOMS.slice((r - 1) * 6, r * 6).map(() => [{ kg: '60', reps: '8' }]) }));
  return { sessions, routines, current: null, notes: {}, rests: {}, trash: [], gyms: [], mu: {}, corps, rv: [], lastBackup: maintenant, rvInit: true };
}
module.exports = { troisAns };
