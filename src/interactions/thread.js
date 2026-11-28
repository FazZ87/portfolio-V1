/* =====================================================================
   FIL DU DEAL — la ligne se remplit au fil du scroll
   ---------------------------------------------------------------------
   - La ligne se « dessine » jusqu'au milieu de l'écran.
   - Chaque jalon (rond numéroté) s'allume quand la ligne l'atteint.
   ===================================================================== */

export function initThread() {
  const thread = document.querySelector('[data-thread]');
  const fill = thread?.querySelector('[data-thread-fill]');
  if (!fill) return; // format pipeline désactivé dans content.js
  const nodes = [...thread.querySelectorAll('[data-thread-node]')];
  let ticking = false;

  function update() {
    ticking = false;
    const rect = thread.getBoundingClientRect();
    // Jusqu'où la ligne doit être remplie (en px depuis le haut du fil)
    const reach = window.innerHeight * 0.55 - rect.top;
    const progress = Math.min(Math.max(reach / rect.height, 0), 1);
    fill.style.setProperty('--progress', progress);

    nodes.forEach((node) => {
      const nodeTop = node.getBoundingClientRect().top - rect.top;
      node.classList.toggle('is-reached', reach >= nodeTop + 12);
    });
  }

  // On recalcule au maximum une fois par image affichée
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}
