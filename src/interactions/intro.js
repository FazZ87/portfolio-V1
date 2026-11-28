/* =====================================================================
   ANIMATION D'OUVERTURE — la feuille qui se déchire
   ---------------------------------------------------------------------
   1. Les lettres du nom, le scotch et l'avatar apparaissent (en CSS,
      dès l'affichage de la page).
   2. À --intro-tear-at (tokens.css), la feuille se déchire : les deux
      moitiés s'envolent et l'accueil apparaît (classe .hero-enter).
   3. Un clic, une touche ou un coup de molette passe l'intro.
   Elle ne rejoue pas pendant la même visite (sessionStorage), et le
   petit script du <head> la saute si elle est désactivée, déjà vue
   ou si le visiteur préfère moins d'animations.
   ===================================================================== */
import { cssDuration } from '../utils.js';

export function initIntro(content) {
  const root = document.documentElement;
  const intro = document.querySelector('[data-intro]');

  /** Révèle l'accueil (lance les animations du hero). */
  const openHero = () => {
    if (root.classList.contains('hero-enter')) return;
    root.classList.add('hero-enter');
    document.dispatchEvent(new CustomEvent('intro:open'));
  };

  // Pas d'intro : on révèle l'accueil tout de suite
  if (!intro || root.classList.contains('intro-skip')) {
    intro?.remove();
    openHero();
    return;
  }

  root.classList.add('intro-active'); // bloque le scroll pendant l'intro
  if (content.intro.oncePerSession) {
    try {
      sessionStorage.setItem('intro-seen', '1');
    } catch {
      // navigation privée : tant pis, l'intro rejouera
    }
  }

  let torn = false;
  const events = ['keydown', 'wheel', 'touchstart'];

  function tear() {
    if (torn) return;
    torn = true;
    clearTimeout(timer);
    events.forEach((type) => window.removeEventListener(type, tear));
    intro.classList.add('is-tearing');
    root.classList.remove('intro-active');
    setTimeout(openHero, 200); // l'accueil s'anime pendant l'envol
    setTimeout(() => intro.remove(), cssDuration('--intro-tear-duration') + 150);
  }

  // performance.now() = temps écoulé depuis l'ouverture de la page
  const timer = setTimeout(tear, Math.max(0, cssDuration('--intro-tear-at') - performance.now()));
  intro.addEventListener('click', tear);
  events.forEach((type) => window.addEventListener(type, tear, { passive: true }));
}
