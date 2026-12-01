/* Fluxe Suivi — Dessins des machines et des exercices (v2.7, style « aplat dégradé »).
   Chaque dessin est un petit SVG (240 × 180, sol à y = 160) assemblé à partir de pièces communes :
   tubes en métal, coussins au dégradé Fluxe, disques, colonnes de poids, silhouettes.
   Rien n'est téléchargé : tout marche hors ligne et reste net sur tous les écrans.
   Règle : une MACHINE est dessinée seule ; un exercice aux POIDS LIBRES, au poids du corps ou à la poulie
   est dessiné avec une silhouette qui fait le mouvement (sinon tous les exercices à la barre se ressembleraient).
   Les dessins sont rangés dans js/dessins/ (v3.21.2) : pieces.js, gabarits.js, registre.js,
   puis machines-disques.js, machines-guidees.js et poids-libres.js (l’ordre des imports = l’ordre des dessins). */
import {D} from './dessins/registre.js';
import './dessins/machines-disques.js';
import './dessins/machines-guidees.js';
import './dessins/poids-libres.js';

/* ---------- Ce que le reste de l'appli utilise ---------- */
/* Le dessin d'un exercice (ou '' s'il n'en a pas : exercice perso → ancien pictogramme) */
export function dessin(n) {
  const f = D[n];
  if (!f) return '';
  return `<svg class="dx" viewBox="12 4 216 164" aria-hidden="true"><circle cx="120" cy="96" r="82" fill="url(#fxH)"/><ellipse class="dF" cx="120" cy="162" rx="96" ry="6"/>${f()}</svg>`;
}
export const aDessin = n => !!D[n];
export const NOMS_DESSINES = () => Object.keys(D);
/* Dégradés et couleurs partagés par tous les dessins : à placer UNE fois dans la page */
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="fxP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset=".55" stop-color="#818cf8"/><stop offset="1" stop-color="#c084fc"/></linearGradient>
<radialGradient id="fxH"><stop offset="0" stop-color="#818cf8" stop-opacity=".2"/><stop offset="1" stop-color="#818cf8" stop-opacity="0"/></radialGradient></defs>
<style>
.dx .dT{fill:none;stroke:#2b3255;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.dx .dH{fill:none;stroke:#fff;stroke-opacity:.2;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dx .dP{fill:url(#fxP)}.dx .dPu{fill:#3730a3;fill-opacity:.35}
.dx .dK{fill:#3a4268;stroke:#2b3255;stroke-width:2;stroke-linejoin:round}.dx .dKi{fill:#e4e8f5;stroke:#2b3255;stroke-width:2}
.dx .dW{fill:#232a4a}.dx .dL{fill:#c3cae2;stroke:#7e88ab;stroke-width:2}.dx .dLf{fill:#dde2f2;stroke:#a3abc8;stroke-width:2}
.dx .dLr{fill:none;stroke:#7e88ab;stroke-width:1.5}.dx .dLh{fill:#2b3255}
.dx .dU{fill:#c3cae2;stroke:#2b3255;stroke-width:2}
.dx .dG{fill:none;stroke:#0b1022;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.dx .dC{fill:none;stroke:#6b7493;stroke-width:1.8;stroke-dasharray:4 3;stroke-linecap:round}.dx .dC2{fill:none;stroke:#6b7493;stroke-width:1.5}
.dx .dS{fill:#5eead4}.dx .dF{fill:#4f46e5;fill-opacity:.12}.dx .dM{fill:#c7cdf0}
.dx .dB,.dx .dBf,.dx .dBa{fill:none;stroke-linecap:round;stroke-linejoin:round}.dx .dB{stroke:#6a71ec}.dx .dBf{stroke:#b3b8f6}.dx .dBa{stroke:#454cc9}
.dx .dBh,.dx .dBr{fill:#6a71ec}
</style></svg>`;
