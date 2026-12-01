/* Fluxe Suivi - service worker (fonctionnement hors ligne)
   Stratégie : réseau d'abord (tu vois toujours la dernière version),
   et si le téléphone est hors ligne, on utilise la copie gardée en cache.

   ATTENTION : Fluxe Suivi, Fluxe App et ATLAS sont publiés sur le même domaine
   (ryoths.github.io). Dans le navigateur, ils partagent donc le même espace de caches.
   Règle de sécurité : Fluxe Suivi ne supprime QUE ses propres caches, reconnus par
   leur préfixe. Il ne touche jamais aux caches des autres applications ni aux caches inconnus.
   (Les données de l'app sont dans le localStorage : ce fichier n'y touche jamais.) */

const PREFIXE = 'fluxe-suivi-';
const VERSION = PREFIXE + 'v59'; // change ce numéro à chaque mise à jour de l'app

// Anciens noms de cache utilisés par Fluxe Suivi avant le préfixe (relevés dans l'historique Git).
// Ils ne sont PAS supprimés : ils servent seulement de secours en lecture pendant la transition.
const ANCIENS_CACHES = ['fluxe-v10', 'fluxe-v6', 'fluxe-v5', 'muscu-v7', 'muscu-v6', 'muscu-v5', 'muscu-v4', 'muscu-v2', 'muscu-v1'];

const FICHIERS = [
  './', 'index.html', 'manifest.json', 'css/app.css?v=3.21.4', 'js/main.js?v=3.21.4',
  // les autres morceaux du code (chargés par js/main.js)
  'js/actions.js',
  'js/nuage.js',
  'js/nuage-fusion.js',
  'js/nuage-messages.js',
  'js/erreurs.js',
  'js/vues/erreurs.js',
  'js/nuage-config.js',
  'js/vues/nuage.js',
  'js/gestes/nuage.js',
  'js/gestes/corps.js',
  'js/gestes/club.js',
  'js/gestes/historique.js',
  'js/resume-seance.js',
  'js/resume-routine.js',
  'js/partage.js',
  'js/question.js',
  'js/gestes/question.js',
  'confidentialite.html',
  'js/gestes/donnees.js',
  'js/gestes/ecrans.js',
  'js/gestes/repos.js',
  'js/gestes/routines.js',
  'js/gestes/salle.js',
  'js/gestes/seance.js',
  'js/gestes/fin-seance.js',
  'js/calculs.js',
  'js/catalogue.js',
  'js/config.js',
  'js/courbe.js',
  'js/muscles.js',
  'js/progression.js',
  'js/mannequin.js',
  'js/recompenses.js',
  'js/glisser.js',
  'js/annuler.js',
  'js/dessins.js',
  'js/dessins/pieces.js',
  'js/dessins/gabarits.js',
  'js/dessins/registre.js',
  'js/dessins/machines-disques.js',
  'js/dessins/machines-guidees.js',
  'js/dessins/poids-libres.js',
  'js/dialogue.js',
  'js/donnees.js',
  'js/etat.js',
  'js/icones.js',
  'js/installation.js',
  'js/minuteur.js',
  'js/outils.js',
  'js/pictos.js',
  'js/rappel.js',
  'js/rendu.js',
  'js/salle.js',
  'js/club.js',
  'js/club-reseau.js', 'js/jour.js', 'js/compteur.js', 'js/compteur-envoi.js', 'js/vues/compteur.js', 'js/clubs-connus.js', 'js/clubs/on-air.js', 'js/clubs/basic-fit.js', 'js/clubs/fitness-park.js', 'js/clubs/orange-bleue.js', 'js/clubs/neoness.js', 'js/clubs/keepcool.js',
  'js/routines.js',
  'js/ecran.js',
  'js/sauvegarde.js',
  'js/veille.js',
  'js/versions.js',
  'js/vues/ecran-sauvegarde.js',
  'js/vues/guide.js',
  'js/vues/historique.js',
  'js/vues/panneaux.js',
  'js/vues/seance.js',
  'js/vues/stats.js',
  'js/vues/progression.js',
  'js/vues/serie.js',
  'js/vues/corps.js',
  'js/vues/club.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'icons/apple-touch-icon-v2.png', 'icons/favicon.png',
  // la police Barlow Condensed, hébergée dans l'app (plus de Google Fonts)
  'fonts/barlow-condensed-500.woff2', 'fonts/barlow-condensed-600.woff2',
  'fonts/barlow-condensed-700.woff2', 'fonts/barlow-condensed-800.woff2'
];

// Un cache appartient à Fluxe Suivi uniquement s'il porte son préfixe.
const estUnCacheFluxeSuivi = nom => nom.startsWith(PREFIXE);

self.addEventListener('install', e => {
  // Tout ou rien : si un seul fichier manque, l'installation échoue et l'ancienne version
  // (complète) reste en place. Ainsi le téléphone n'a jamais une copie hors ligne à trous.
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(FICHIERS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Nettoyage : uniquement les anciennes versions préfixées de Fluxe Suivi.
  e.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms.filter(n => estUnCacheFluxeSuivi(n) && n !== VERSION).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Cherche une réponse uniquement dans les caches de Fluxe Suivi (actuel d'abord, puis anciens noms).
const chercherDansMesCaches = async requete => {
  const noms = await caches.keys();
  for (const nom of [VERSION, ...ANCIENS_CACHES]) {
    if (!noms.includes(nom)) continue;
    const trouve = await (await caches.open(nom)).match(requete);
    if (trouve) return trouve;
  }
  return undefined;
};

// Même requête, mais en demandant toujours au serveur si le fichier a changé.
const sansVieilleCopie = req => { try { return new Request(req, { cache: 'no-cache' }); } catch (x) { return req; } };

// Réseau faible (v3.16) : si le serveur ne répond pas en DELAI ms, la copie du téléphone est utilisée tout de suite
// (la réponse du réseau, si elle arrive, met quand même la copie à jour pour la prochaine fois).
// Pendant LENT ms ensuite, les autres fichiers sont pris directement dans la copie : l'app s'ouvre en quelques secondes.
const DELAI = 2500;
const LENT = 30000;
let lentJusqua = 0;
const attendre = ms => new Promise(ok => setTimeout(() => ok(undefined), ms));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Seuls les fichiers de l'app elle-même sont gérés (plus aucun site extérieur).
  if (url.origin !== location.origin) return;

  const copieDuTelephone = async () =>
    (await chercherDansMesCaches(e.request)) ||
    (e.request.mode === 'navigate' ? await chercherDansMesCaches('index.html') : undefined);

  // cache: 'no-cache' = toujours demander au serveur si le fichier a changé (évite les vieilles copies du téléphone)
  const reseau = fetch(sansVieilleCopie(e.request)).then(rep => {
    if (rep && rep.ok) {
      lentJusqua = 0;
      const copie = rep.clone();
      caches.open(VERSION).then(c => c.put(e.request, copie));
    }
    return rep;
  });
  e.waitUntil(reseau.then(() => {}, () => {}));

  e.respondWith((async () => {
    if (Date.now() < lentJusqua) {
      const vite = await copieDuTelephone();
      if (vite) return vite;
    }
    try {
      const rep = await Promise.race([reseau, attendre(DELAI)]);
      if (rep) return rep;
      const vite = await copieDuTelephone(); // trop lent : on n'attend plus
      if (vite) {
        lentJusqua = Date.now() + LENT;
        return vite;
      }
      return await reseau; // rien en copie : on n'a pas d'autre choix que d'attendre
    } catch (x) {
      return (await copieDuTelephone()) || Response.error();
    }
  })());
});
