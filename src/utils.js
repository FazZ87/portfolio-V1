/* =====================================================================
   UTILS.JS — petites fonctions utilitaires partagées
   ===================================================================== */

/**
 * Protège un texte avant de l'insérer dans le HTML
 * (évite qu'un « < » ou un « & » casse la page).
 */
export function escapeHtml(text = '') {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return frenchSpacing(String(text)).replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Typographie française : espace insécable avant ? ! : ; » % et ·
 * (évite qu'un « ? » se retrouve tout seul en début de ligne).
 */
export function frenchSpacing(text = '') {
  return text.replace(/ ([?!:;»%·])/g, '\u00A0$1').replace(/« /g, '«\u00A0');
}

/**
 * Comme escapeHtml, mais transforme les *mots entre étoiles*
 * en mots surlignés (classe .hl).
 */
export function richText(text = '') {
  return escapeHtml(text).replace(/\*(.+?)\*/g, '<span class="hl">$1</span>');
}

/** Attributs pour un lien qui s'ouvre dans un nouvel onglet. */
export const EXTERNAL = 'target="_blank" rel="noopener noreferrer"';

/** Transforme un numéro « 06 00 00 00 00 » en lien tel:+33600000000 */
export function phoneHref(phone = '') {
  const digits = phone.replace(/[^\d+]/g, '');
  return digits.startsWith('0') ? `tel:+33${digits.slice(1)}` : `tel:${digits}`;
}

/** true si l'utilisateur a demandé à réduire les animations. */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Lit une durée définie dans tokens.css (ex. '--delay-welcome') en millisecondes. */
export function cssDuration(name) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (raw.endsWith('ms')) return parseFloat(raw);
  if (raw.endsWith('s')) return parseFloat(raw) * 1000;
  return 0;
}

/**
 * Prépare un titre pour l'animation « mot par mot » :
 * chaque mot est enveloppé dans 2 <span> (voir .split dans base.css).
 * Les *mots entre étoiles* restent en italique, et la ponctuation
 * reste collée au mot qui la précède.
 */
export function splitTitle(text = '') {
  // 1. Découpe en morceaux { html, glued } (glued = collé au mot d'avant)
  const words = [];
  text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .forEach((segment) => {
      const isHl = segment.startsWith('*') && segment.endsWith('*');
      const clean = escapeHtml(isHl ? segment.slice(1, -1) : segment);
      clean.split(' ').forEach((word, i) => {
        if (!word) return;
        const glued = i === 0 && words.length > 0 && !/^ /.test(clean) && !isHl && !/ $/.test(words.at(-1).raw);
        words.push({ html: isHl ? `<span class="hl">${word}</span>` : word, glued, raw: clean });
      });
    });

  // 2. Recolle la ponctuation, puis enveloppe chaque mot
  const merged = [];
  words.forEach((w) => {
    if (w.glued && merged.length) merged[merged.length - 1] += w.html;
    else merged.push(w.html);
  });
  return merged
    .map((html, i) => `<span class="split__word"><span class="split__inner" style="--w: ${i}">${html}</span></span>`)
    .join(' ');
}

/**
 * Lance « callback » quand l'accueil est révélé : tout de suite s'il
 * n'y a pas d'animation d'ouverture, sinon au moment où la feuille
 * se déchire (événement « intro:open », voir interactions/intro.js).
 */
export function whenIntroOpen(callback) {
  if (document.documentElement.classList.contains('hero-enter')) callback();
  else document.addEventListener('intro:open', callback, { once: true });
}
