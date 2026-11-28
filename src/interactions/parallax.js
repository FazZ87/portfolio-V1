/* =====================================================================
   PARALLAXE — les morceaux de papier et les nuages bougent à des
   vitesses différentes pendant le scroll (effet de profondeur).
   data-parallax="0.15" → se décale de 15 % de la distance parcourue.
   Désactivé si l'utilisateur a demandé moins d'animations.
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

export function initParallax() {
  if (prefersReducedMotion()) return;
  const items = [...document.querySelectorAll('[data-parallax]')].map((el) => ({
    el,
    speed: Number(el.dataset.parallax) || 0,
  }));
  if (!items.length) return;

  let ticking = false;
  function update() {
    ticking = false;
    const vh = window.innerHeight;
    items.forEach(({ el, speed }) => {
      const rect = el.parentElement.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) return; // hors écran : on ne calcule pas
      // 0 quand le bloc parent est centré dans l'écran
      const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    });
  }
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}
