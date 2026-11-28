/* =====================================================================
   SIGNATURE DU BON DE COMMANDE
   ---------------------------------------------------------------------
   Clic sur « Signer » :
   1. la signature se dessine, le tampon « DEAL WON 🎉 » tombe,
   2. des confettis légers (désactivés si animations réduites),
   3. l'avatar fait la fête,
   4. les boutons « Choisir mon créneau » / « Plutôt par mail »
      apparaissent (un navigateur bloque l'ouverture automatique
      d'un onglet, donc on laisse le visiteur cliquer).
   ===================================================================== */
import { prefersReducedMotion } from '../utils.js';

/** Confettis sur un <canvas> (sans librairie). */
function confetti(canvas) {
  const ctx = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const styles = getComputedStyle(document.documentElement);
  const colors = ['--color-cobalt', '--color-green-bright', '--color-butter', '--color-rose', '--color-sky-deep', '--color-amber'].map(
    (v) => styles.getPropertyValue(v).trim(),
  );

  const pieces = Array.from({ length: 90 }, () => ({
    x: rect.width / 2 + (Math.random() - 0.5) * 80,
    y: rect.height * 0.55,
    vx: (Math.random() - 0.5) * 9,
    vy: -Math.random() * 9 - 4,
    size: Math.random() * 6 + 4,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  const start = performance.now();
  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, rect.width, rect.height);
    pieces.forEach((p) => {
      p.vy += 0.25; // gravité
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - elapsed / 2200);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    });
    if (elapsed < 2200) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, rect.width, rect.height);
  }
  requestAnimationFrame(frame);
}

export function initSignature(content) {
  const order = document.querySelector('[data-order]');
  if (!order) return;

  const button = order.querySelector('[data-sign]');
  const after = order.querySelector('[data-order-after]');
  const canvas = order.querySelector('[data-confetti]');

  button.addEventListener('click', () => {
    if (order.classList.contains('is-signed')) return;
    order.classList.add('is-signed');
    button.disabled = true;

    if (!prefersReducedMotion()) confetti(canvas);

    document.dispatchEvent(
      new CustomEvent('avatar:say', { detail: { text: content.avatar.reactions.signed, pose: 'party' } }),
    );

    // Les boutons de prise de RDV arrivent après le tampon
    setTimeout(() => {
      after.hidden = false;
      after.focus();
    }, prefersReducedMotion() ? 0 : 900);
  });
}
