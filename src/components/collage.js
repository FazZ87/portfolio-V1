/* =====================================================================
   COLLAGE — petits morceaux de papier décoratifs
   ---------------------------------------------------------------------
   paper() : un morceau de papier déchiré (couleur + motif au choix)
   tape()  : un bout de scotch
   Tous sont décoratifs (aria-hidden) et positionnés en CSS.
   ===================================================================== */

/**
 * @param {object} o
 * @param {string} o.color     white, canvas, mint, marigold, periwinkle, sky
 * @param {string} o.pattern   '' | lines | grid | dots
 * @param {string} o.torn      '' (4 côtés) | x (haut+bas) | top
 * @param {boolean} o.altEdge  utilise la 2e forme de déchirure
 * @param {string} o.className classe pour le positionner
 * @param {number} o.parallax  vitesse de parallaxe au scroll (ex. 0.15)
 */
export function paper({ color = 'white', pattern = '', torn = '', altEdge = false, className = '', parallax } = {}) {
  const classes = ['paper', `paper--${color}`, pattern && `paper--${pattern}`, className].filter(Boolean).join(' ');
  const tornClasses = ['torn', torn && `torn--${torn}`, altEdge && 'torn--b'].filter(Boolean).join(' ');
  const parallaxAttr = parallax ? ` data-parallax="${parallax}"` : '';
  return `<div class="${classes}"${parallaxAttr} aria-hidden="true"><div class="paper__sheet ${tornClasses}"></div></div>`;
}

export function tape(className = '', color = '') {
  return `<span class="tape ${color ? `tape--${color}` : ''} ${className}" aria-hidden="true"></span>`;
}
