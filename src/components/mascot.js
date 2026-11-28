/* =====================================================================
   MASCOT — « Lido », la mascotte originale du site
   ---------------------------------------------------------------------
   Un petit commercial rond avec un casque-micro. Dessin en SVG
   (contours épais, aplats, pas de dégradé) pour rester dans le style
   « livre d'images » du design.
   Les couleurs d'illustration (rose, bleu…) restent DANS le dessin,
   jamais dans l'interface.
   variant : 'hello' (fait coucou). D'autres poses arriveront
   pour les sections suivantes.
   ===================================================================== */

const INK = '#000437';
const GREEN = '#58cc02';
const GREEN_DARK = '#46a302';
const LEAF = '#a5ed6e';
const BLUE = '#1cb0f6';
const PINK = '#ff9ec8';

/** Un bras « boudin » : contour encre + remplissage vert. */
function arm(d, className = '') {
  return `
    <g class="${className}">
      <path d="${d}" stroke="${INK}" stroke-width="17" stroke-linecap="round" fill="none"/>
      <path d="${d}" stroke="${GREEN}" stroke-width="8" stroke-linecap="round" fill="none"/>
    </g>`;
}

export function renderMascot(variant = 'hello') {
  const waving = variant === 'hello';
  return `
  <svg class="mascot mascot--${variant}" viewBox="0 0 200 200" width="200" height="200"
    aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <!-- pieds -->
    <ellipse cx="78" cy="170" rx="15" ry="9" fill="${GREEN_DARK}" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="122" cy="170" rx="15" ry="9" fill="${GREEN_DARK}" stroke="${INK}" stroke-width="5"/>

    <!-- bras -->
    ${waving ? arm('M46 124 C 30 116, 22 100, 24 82', 'mascot__wave') : arm('M44 130 C 32 138, 30 148, 36 156')}
    ${arm('M156 130 C 168 138, 170 148, 164 156')}

    <!-- corps -->
    <ellipse cx="100" cy="114" rx="62" ry="57" fill="${GREEN}" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="100" cy="134" rx="34" ry="22" fill="${LEAF}"/>

    <!-- arceau du casque -->
    <path d="M42 106 C 40 36, 160 36, 158 106" stroke="${INK}" stroke-width="10" stroke-linecap="round" fill="none"/>

    <!-- yeux -->
    <ellipse cx="80" cy="100" rx="13" ry="15" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="120" cy="100" rx="13" ry="15" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <g class="mascot__pupils">
      <circle cx="83" cy="103" r="6.5" fill="${INK}"/>
      <circle cx="123" cy="103" r="6.5" fill="${INK}"/>
      <circle cx="85" cy="100" r="2.2" fill="#fff"/>
      <circle cx="125" cy="100" r="2.2" fill="#fff"/>
    </g>

    <!-- joues + sourire -->
    <ellipse cx="64" cy="122" rx="8" ry="5" fill="${PINK}"/>
    <ellipse cx="136" cy="122" rx="8" ry="5" fill="${PINK}"/>
    <path d="M88 123 Q 100 140 112 123 Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>

    <!-- écouteurs + micro -->
    <rect x="28" y="92" width="24" height="38" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
    <rect x="148" y="92" width="24" height="38" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
    <path d="M160 128 C 160 146, 142 148, 126 143" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <ellipse cx="121" cy="142" rx="8" ry="6" fill="${INK}"/>

    ${waving ? `<circle cx="24" cy="78" r="10" fill="${GREEN}" stroke="${INK}" stroke-width="5" class="mascot__wave"/>` : ''}
  </svg>`;
}
