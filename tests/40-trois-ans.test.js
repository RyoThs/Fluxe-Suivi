/* v3.21.2 : l'appli tient-elle 3 ans de muscu ? (546 séances, 6 exercices, 5 séries, 1 pesée par semaine)
   - la place prise reste loin de la limite du téléphone (environ 5 Mo) ;
   - chaque onglet s'ouvre vite, même avec un processeur ralenti 4 fois (téléphone moyen) ;
   - les records de l'Historique sont calculés en un seul passage, et donnent le même résultat qu'avant. */
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { demarrer, donner } = require('./outils');
const { troisAns } = require('./donnees-3-ans');

const url = f => pathToFileURL(path.join(__dirname, '..', 'js', f)).href;
let A, R;
test.before(async () => { A = await demarrer(); R = await import(url('resume-seance.js')); });
test.after(async () => { await A.fermer(); });

const D = troisAns();
const affiche = p => p.evaluate(() => new Promise(r => requestAnimationFrame(() => setTimeout(r))));

test('3 ans de données prennent moins de 1,5 Mo (la limite d’un téléphone est d’environ 5 Mo)', () => {
  assert.equal(D.sessions.length, 546);
  assert.ok(JSON.stringify(D).length < 1.5e6, (JSON.stringify(D).length / 1e3).toFixed(0) + ' Ko');
});

test('records en un seul passage : exactement les mêmes cartes que le calcul séance par séance', () => {
  const l = D.sessions.slice(0, 120);
  const tous = R.resumes(l, {});
  for (const s of l) assert.deepEqual(tous.get(s.id), R.resume(s, l, {}), s.id);
  /* deux séances à la même heure ne se battent pas l'une l'autre */
  const a = { id: 'a', date: 1e12, exercises: [{ name: 'Squat', sets: [{ kg: '100', reps: '5', done: true }] }] };
  const b = { id: 'b', date: 1e12, exercises: [{ name: 'Squat', sets: [{ kg: '120', reps: '5', done: true }] }] };
  const c = { id: 'c', date: 1e12 + 1, exercises: [{ name: 'Squat', sets: [{ kg: '110', reps: '5', done: true }] }] };
  const m = R.resumes([c, b, a], {});
  for (const s of [a, b, c]) assert.deepEqual(m.get(s.id), R.resume(s, [a, b, c], {}), s.id);
});

test('avec 3 ans de données et un téléphone moyen, chaque onglet s’ouvre en moins de 1,5 s, sans erreur', async () => {
  const p = await A.page();
  const cdp = await p.context().newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await donner(p, D);
  for (const tab of ['histo', 'stats', 'aide', 'seance']) {
    const t = Date.now();
    await p.click(`nav [data-tab=${tab}]`);
    await affiche(p);
    const ms = Date.now() - t;
    assert.ok(ms < 1500, `onglet ${tab} : ${ms} ms`);
  }
  assert.equal(await p.locator('.hx-c').count(), 0, 'on est revenu sur Séance');
  await p.click('nav [data-tab=histo]');
  assert.equal(await p.locator('.hx-c').count(), 546, 'toutes les séances sont là');
  assert.deepEqual(p.erreurs, []);
});
