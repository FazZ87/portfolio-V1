/* =====================================================================
   TRAIT À L'ENCRE — le chemin du parcours
   ---------------------------------------------------------------------
   1. Le tracé est calculé à partir de la position des pastilles
      (.xp__pin) : il part du haut, passe par chaque pastille en
      ondulant, et finit en bas. Recalculé si la fenêtre change.
   2. Il se dessine au fil du scroll (stroke-dashoffset).
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

/** Position d'un élément dans le conteneur, sans tenir compte des animations (transform). */
function offsetWithin(el, container) {
  let x = 0;
  let y = 0;
  let node = el;
  while (node && node !== container) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2 };
}

/** Construit une courbe douce qui passe par tous les points. */
function curveThrough(points) {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const p = points[i - 1];
    const q = points[i];
    const dy = (q.y - p.y) * 0.55;
    // tangentes verticales → belles « S » entre deux pastilles
    d += ` C ${p.x} ${p.y + dy}, ${q.x} ${q.y - dy}, ${q.x} ${q.y}`;
  }
  return d;
}

export function initDrawPath() {
  const container = document.querySelector('[data-draw-container]');
  if (!container) return;
  const svg = container.querySelector('svg');
  const path = container.querySelector('[data-draw]');
  const pins = [...container.querySelectorAll('.xp__pin')];
  let length = 0;

  function build() {
    const box = { width: container.offsetWidth, height: container.offsetHeight };
    const centers = pins.map((pin) => offsetWithin(pin, container));
    if (!centers.length) return;
    const isWide = box.width >= 860;
    const startX = isWide ? box.width / 2 : centers[0].x;
    const points = [{ x: startX, y: 0 }, ...centers, { x: startX, y: box.height }];

    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    path.setAttribute('d', curveThrough(points));
    length = path.getTotalLength();
    path.style.strokeDasharray = length;
    update();
  }

  function update() {
    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = 0;
      return;
    }
    const rect = container.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 quand le haut du bloc arrive aux 3/4 de l'écran, 1 quand le bas passe le milieu
    const progress = Math.min(Math.max((vh * 0.75 - rect.top) / (rect.height + vh * 0.25), 0), 1);
    path.style.strokeDashoffset = length * (1 - progress);
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          update();
        });
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', build);
  build();
  document.fonts?.ready.then(build); // les polices changent la hauteur des cartes
}
