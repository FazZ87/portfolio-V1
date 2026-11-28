/* =====================================================================
   APPARITIONS AU SCROLL
   Tout élément avec data-reveal (ou un titre data-split) reçoit la
   classe .is-visible quand il entre à l'écran → l'animation CSS se
   lance (voir base.css). Une seule fois par élément.
   Démarre après l'animation d'ouverture (interactions/intro.js).
   ===================================================================== */

import { whenIntroOpen } from '../utils.js';

export function initReveal() {
  // On attend la fin de l'animation d'ouverture pour lancer les apparitions
  whenIntroOpen(startReveal);
}

function startReveal() {
  const elements = document.querySelectorAll('[data-reveal], [data-split]');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  elements.forEach((el) => observer.observe(el));
}
