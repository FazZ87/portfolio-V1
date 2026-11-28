/* =====================================================================
   DASHBOARD KPI — les compteurs montent de 0 à leur valeur
   quand le tableau de bord entre à l'écran, et les barres du
   graphique poussent (classe .is-visible, voir sections.css).
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

const DURATION_MS = 1400;

/** Fait monter un nombre de 0 à « target ». */
function countUp(el, target) {
  if (prefersReducedMotion()) {
    el.textContent = target;
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / DURATION_MS, 1);
    const eased = 1 - Math.pow(1 - t, 3); // ralentit à la fin
    el.textContent = Math.round(target * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initKpi() {
  const dashboard = document.querySelector('.dashboard');
  if (!dashboard) return;

  const counters = [...dashboard.querySelectorAll('[data-count]')];
  // Avant l'animation, on part de 0 (le HTML contient la vraie valeur pour Google)
  counters.forEach((el) => (el.textContent = '0'));

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      dashboard.classList.add('is-counting');
      counters.forEach((el) => countUp(el, Number(el.dataset.count)));
      observer.disconnect();
    },
    { threshold: 0.35 },
  );
  observer.observe(dashboard);
}
