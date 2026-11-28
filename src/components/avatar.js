/* =====================================================================
   AVATAR — le petit toi qui accompagne le visiteur
   ---------------------------------------------------------------------
   Dessin en SVG (aplats doux, sans contour) dans un rond pastel.
   - Les couleurs (peau, cheveux, tenue…) se règlent dans tokens.css,
     section « 7. AVATAR ».
   - Il change d'accessoire selon la section (content.js → avatar) :
       headset   → casque-micro (Expertises)
       clipboard → fiche (En chiffres)
       map       → carte (Parcours)
       laptop    → ordinateur (Projets)
       shield    → bouclier ✓ (FAQ)
       pen       → stylo + contrat (Contact)
       cap       → toque de diplômé (Formation)
       party     → Fête 🎉
       none      → aucun accessoire
     C'est l'attribut data-pose (mis à jour en JS) qui choisit lequel
     est visible (voir sections.css → « Avatar »).
   ===================================================================== */

const C = {
  skin: 'var(--avatar-skin)',
  skinShade: 'var(--avatar-skin-shade)',
  hair: 'var(--avatar-hair)',
  hairShine: 'var(--avatar-hair-shine)',
  jacket: 'var(--avatar-jacket)',
  jacketShade: 'var(--avatar-jacket-shade)',
  shirt: 'var(--avatar-shirt)',
  eyes: 'var(--avatar-eyes)',
  mouth: 'var(--avatar-mouth)',
  blush: 'var(--avatar-blush)',
  prop: 'var(--avatar-prop)',
  accent: 'var(--avatar-prop-accent)',
};

/** Les accessoires, un groupe SVG par étape. */
const props = {
  headset: `
    <path d="M33 58 C 32 25, 88 25, 87 58" stroke="${C.prop}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="28" y="52" width="10" height="17" rx="5" fill="${C.prop}"/>
    <rect x="82" y="52" width="10" height="17" rx="5" fill="${C.prop}"/>
    <path d="M33 68 C 34 80, 43 83, 51 81" stroke="${C.prop}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="52.5" cy="80.6" r="3" fill="${C.accent}"/>`,

  clipboard: `
    <g transform="rotate(-8 88 112)">
      <rect x="72" y="92" width="32" height="40" rx="5" fill="#c9a27c"/>
      <rect x="76" y="98" width="24" height="30" rx="2" fill="#fff"/>
      <rect x="82" y="88" width="12" height="7" rx="2.5" fill="${C.prop}"/>
      <path d="M80 106 h14 M80 112 h16 M80 118 h10" stroke="#c7c2bb" stroke-width="2" stroke-linecap="round"/>
      <path d="M90 121 l3 3 l6 -7" stroke="var(--color-green)" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`,

  map: `
    <g transform="rotate(6 90 112)">
      <path d="M70 98 l12 -4 l12 4 l12 -4 v30 l-12 4 l-12 -4 l-12 4 z" fill="#fff"/>
      <path d="M82 94 v30 M94 98 v30" stroke="#e5dfd8" stroke-width="1.5"/>
      <path d="M74 120 C 80 110, 88 118, 94 108 S 102 104, 102 102" stroke="${C.accent}" stroke-width="2" stroke-dasharray="3 3" fill="none" stroke-linecap="round"/>
      <circle cx="102" cy="101" r="3.4" fill="var(--color-green-bright)"/>
    </g>`,

  laptop: `
    <rect x="30" y="98" width="60" height="38" rx="5" fill="#dfe3ea"/>
    <rect x="30" y="98" width="60" height="38" rx="5" fill="none" stroke="#c9ced8" stroke-width="1.5"/>
    <circle cx="60" cy="116" r="5" fill="#fff"/>
    <path d="M57.6 116 l1.8 1.8 l3.2 -3.6" stroke="${C.accent}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,

  shield: `
    <path d="M90 92 l15 5 v12 c0 11 -7 18 -15 22 c-8 -4 -15 -11 -15 -22 v-12 z" fill="var(--color-green)"/>
    <path d="M83 111 l5 5 l10 -11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,

  pen: `
    <g transform="rotate(-6 84 114)">
      <rect x="66" y="96" width="34" height="36" rx="3" fill="#fff"/>
      <path d="M71 104 h20 M71 109 h24 M71 114 h16" stroke="#d8d2ca" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M72 124 c4 -5 7 3 11 -2 s5 2 8 -1" stroke="${C.accent}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="rotate(35 98 106)">
      <rect x="95" y="84" width="7" height="28" rx="3" fill="${C.prop}"/>
      <path d="M95 112 h7 l-3.5 7 z" fill="#c9a227"/>
    </g>`,

  cap: `
    <path d="M30 34 L60 20 L90 34 L60 46 Z" fill="${C.prop}"/>
    <path d="M44 40 v10 c0 5 32 5 32 0 v-10 l-16 6 z" fill="${C.prop}"/>
    <path d="M84 37 v14" stroke="var(--color-marigold)" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="84" cy="53" r="3" fill="var(--color-marigold)"/>`,

  party: `
    <path d="M24 30 l4 8 M18 46 l8 2 M96 26 l-4 8 M104 44 l-8 2" stroke="var(--color-amber)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="30" cy="22" r="3" fill="var(--color-cobalt)"/>
    <circle cx="92" cy="18" r="3" fill="var(--color-green-bright)"/>
    <rect x="100" y="56" width="6" height="6" rx="1.5" fill="var(--color-rose)" transform="rotate(20 103 59)"/>
    <rect x="14" y="60" width="6" height="6" rx="1.5" fill="var(--color-butter)" transform="rotate(-15 17 63)"/>`,
};

/**
 * Dessine l'avatar.
 * @param {string} pose  accessoire visible au départ
 * @param {string} idSuffix  suffixe unique (si plusieurs avatars sur la page)
 */
export function renderAvatar(pose = 'headset', idSuffix = 'main') {
  const clipId = `avatar-clip-${idSuffix}`;
  const propGroups = Object.entries(props)
    .map(([name, svg]) => `<g class="avatar__prop" data-prop="${name}">${svg}</g>`)
    .join('');

  return `
  <svg class="avatar" data-pose="${pose}" viewBox="0 0 120 140" width="120" height="140"
    aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="${clipId}"><circle cx="60" cy="80" r="56"/></clipPath>
    </defs>

    <!-- rond de fond -->
    <circle cx="60" cy="80" r="56" fill="var(--avatar-bg)"/>

    <!-- buste (coupé par le rond) -->
    <g clip-path="url(#${clipId})">
      <path d="M12 140 C 14 110, 32 98, 60 98 C 88 98, 106 110, 108 140 Z" fill="${C.jacket}"/>
      <path d="M49 99 L60 121 L71 99 Z" fill="${C.shirt}"/>
      <path d="M47 100 L58 128 L42 116 Z" fill="${C.jacketShade}"/>
      <path d="M73 100 L62 128 L78 116 Z" fill="${C.jacketShade}"/>
      <rect x="51" y="82" width="18" height="20" rx="7" fill="${C.skinShade}"/>
    </g>

    <!-- tête -->
    <g class="avatar__head">
      <circle cx="35" cy="62" r="6" fill="${C.skinShade}"/>
      <circle cx="85" cy="62" r="6" fill="${C.skinShade}"/>
      <ellipse cx="60" cy="60" rx="25" ry="28" fill="${C.skin}"/>

      <!-- cheveux -->
      <path d="M34 60 C 29 32, 47 22, 62 23 C 81 23, 92 36, 86 60 C 85 49, 77 41, 64 41 C 54 41, 45 39, 40 47 C 37 51, 35 56, 34 60 Z" fill="${C.hair}"/>
      <path d="M46 34 C 54 22, 74 21, 82 32 C 72 27, 58 28, 46 34 Z" fill="${C.hairShine}"/>

      <!-- sourcils -->
      <path class="avatar__brows" d="M46 54 Q 51 51 56 54 M64 54 Q 69 51 74 54" stroke="${C.hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>

      <!-- yeux (clignent) -->
      <g class="avatar__eyes">
        <ellipse cx="51" cy="62" rx="3" ry="3.6" fill="${C.eyes}"/>
        <ellipse cx="69" cy="62" rx="3" ry="3.6" fill="${C.eyes}"/>
        <circle cx="52.2" cy="60.8" r="1" fill="#fff"/>
        <circle cx="70.2" cy="60.8" r="1" fill="#fff"/>
      </g>

      <!-- nez, joues, bouche -->
      <path d="M60 63 Q 58 69 61.5 70" stroke="${C.skinShade}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="44" cy="71" rx="4.4" ry="2.6" fill="${C.blush}" opacity="0.55"/>
      <ellipse cx="76" cy="71" rx="4.4" ry="2.6" fill="${C.blush}" opacity="0.55"/>
      <path class="avatar__smile" d="M53 75 Q 60 81 67 75" stroke="${C.mouth}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path class="avatar__grin" d="M52 74 Q 60 85 68 74 Z" fill="${C.mouth}"/>
    </g>

    <!-- accessoires -->
    ${propGroups}
  </svg>`;
}
