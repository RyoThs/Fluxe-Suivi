/* v3.21.2 : panne volontaire « téléphone plein » en pleine séance.
   - un message clair et juste (téléphone plein, pas « navigation privée ») ;
   - les séries restent à l'écran et rien n'est perdu tant que l'appli est ouverte ;
   - dès que la place revient, le toucher suivant enregistre tout et le message disparaît. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { demarrer, donner, donnees, VIDE, KEY } = require('./outils');

let A;
test.before(async () => { A = await demarrer(); });
test.after(async () => { await A.fermer(); });

const st = (kg, reps) => ({ kg: String(kg), reps: String(reps) });
const ROUTINES = [{ id: 'r1', name: 'Pectoraux', exercises: ['Développé couché'], sets: [[st(70, 8), st(72.5, 6), st(75, 5)]] }];
const bandeau = p => p.$eval('#warn', e => (e.hidden ? '' : e.textContent));
/* simule le téléphone plein : l'écriture de Fluxe est refusée comme sur un vrai téléphone (QuotaExceededError) */
const plein = (p, oui) =>
  p.evaluate(([k, oui]) => {
    if (!window.__vraiSet) window.__vraiSet = Storage.prototype.setItem;
    Storage.prototype.setItem = oui
      ? function (cle, v) { if (cle === k) throw new DOMException('plein', 'QuotaExceededError'); return window.__vraiSet.call(this, cle, v); }
      : window.__vraiSet;
  }, [KEY, oui]);

test('téléphone plein en pleine séance : message juste, séries gardées, tout est enregistré quand la place revient', async () => {
  const p = await A.page();
  await donner(p, { ...VIDE, routines: ROUTINES });
  await p.click('[data-act=startr][data-k="0"]');
  await p.waitForSelector('[data-act=chk]');
  await p.click('[data-act=chk] >> nth=0'); /* série 1 : enregistrée normalement */
  assert.equal(await bandeau(p), '');

  await plein(p, true);
  await p.click('[data-act=chk] >> nth=1'); /* série 2 : le téléphone refuse */
  const m = await bandeau(p);
  assert.match(m, /téléphone est plein/i, 'il dit ce qui se passe : ' + m);
  assert.match(m, /libère de la place/i, 'il dit quoi faire');
  assert.doesNotMatch(m, /navigation privée/i, 'pas le conseil d’un autre problème');
  const enregistre = (await donnees(p)).sessions[0].exercises[0].sets.filter(x => x.done).length;
  assert.equal(enregistre, 1, 'dans le téléphone : seulement la série 1');

  await plein(p, false); /* l'utilisateur a libéré de la place */
  await p.click('[data-act=chk] >> nth=2'); /* série 3 */
  assert.equal(await bandeau(p), '', 'le message disparaît');
  assert.equal((await donnees(p)).sessions[0].exercises[0].sets.filter(x => x.done).length, 3, 'les 3 séries sont enregistrées, la 2e n’est pas perdue');
  assert.deepEqual(p.erreurs, []);
});

test('stockage bloqué pour une autre raison (navigation privée…) : l’ancien message reste', async () => {
  const p = await A.page();
  await donner(p, { ...VIDE, routines: ROUTINES });
  await p.evaluate(k => { const v = Storage.prototype.setItem; Storage.prototype.setItem = function (c, x) { if (c === k) throw new DOMException('refus', 'SecurityError'); return v.call(this, c, x); }; }, KEY);
  await p.click('[data-act=startr][data-k="0"]');
  assert.match(await bandeau(p), /navigation privée/);
  assert.deepEqual(p.erreurs, []);
});
