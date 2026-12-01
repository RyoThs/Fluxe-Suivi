/* Fluxe Suivi — Dessins : le registre « nom de l’exercice → dessin », rempli par les fichiers machines-… et poids-libres.js. */
export const D = Object.create(null);
export const add = (names, fn) =>
  names.split('|').forEach(n => {
    D[n] = fn;
  });
