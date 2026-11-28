/* =====================================================================
   COMPTEURS — les chiffres montent de 0 à leur valeur quand ils
   entrent à l'écran. (Le HTML contient la vraie valeur pour Google.)
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

const DURATION_MS = 1600;

function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / DURATION_MS, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initCounters() {
  if (prefersReducedMotion()) return;
  const counters = [...document.querySelectorAll('[data-count]')];
  counters.forEach((el) => (el.textContent = '0'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => observer.observe(el));
}
