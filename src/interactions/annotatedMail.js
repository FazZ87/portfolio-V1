/* =====================================================================
   MAIL ANNOTÉ — les pastilles numérotées affichent une note
   ---------------------------------------------------------------------
   - Clic (ou Entrée / Espace) : ouvre / ferme la note
   - Survol à la souris : ouvre la note le temps du survol
   - Une seule note ouverte à la fois, Échap ferme
   ===================================================================== */

export function initAnnotatedMail() {
  const buttons = [...document.querySelectorAll('[data-hotspot]')];
  if (!buttons.length) return;

  const noteOf = (btn) => document.getElementById(btn.getAttribute('aria-controls'));
  const line = (btn) => btn.closest('.mail__para, .mail__header')?.querySelector('.mail__line');

  function setOpen(btn, open) {
    btn.setAttribute('aria-expanded', String(open));
    noteOf(btn).hidden = !open;
    line(btn)?.classList.toggle('is-highlighted', open);
  }

  function closeAll(except) {
    buttons.forEach((b) => b !== except && setOpen(b, false));
  }

  buttons.forEach((btn) => {
    let pinned = false;

    btn.addEventListener('click', () => {
      pinned = btn.getAttribute('aria-expanded') !== 'true' || !pinned;
      closeAll(btn);
      setOpen(btn, pinned);
    });

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      closeAll(btn);
      setOpen(btn, true);
    });

    btn.parentElement.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && !pinned) setOpen(btn, false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}
