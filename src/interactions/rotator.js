/* =====================================================================
   MOT QUI TOURNE — le dernier mot du titre du hero change toutes les
   2,4 secondes (SaaS → BTP → IA…). Animation en CSS (.rotator).
   Figé sur le 1er mot si animations réduites.
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

const INTERVAL_MS = 2400;

export function initRotator() {
  const rotator = document.querySelector('[data-rotator]');
  if (!rotator || prefersReducedMotion()) return;
  const words = [...rotator.querySelectorAll('.rotator__word')];
  const track = rotator.querySelector('.rotator__track');
  let index = 0;

  // La largeur suit le mot affiché (transition douce en CSS)
  const fit = () => (track.style.width = `${words[index].offsetWidth}px`);
  fit();

  setInterval(() => {
    words[index].classList.remove('is-active');
    words[index].classList.add('is-leaving');
    const leaving = words[index];
    setTimeout(() => leaving.classList.remove('is-leaving'), 700);
    index = (index + 1) % words.length;
    words[index].classList.add('is-active');
    fit();
  }, INTERVAL_MS);
  window.addEventListener('resize', fit);
}
