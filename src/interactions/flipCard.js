/* =====================================================================
   CARTE DE VISITE — se retourne au survol (souris) ou au clic (bouton)
   ---------------------------------------------------------------------
   - Survol à la souris : la carte se retourne, puis revient en sortant.
   - Bouton « Retourner la carte » : la carte reste retournée
     (fonctionne au clavier et au doigt sur mobile).
   - La face cachée est rendue « inert » : on ne peut pas y tabuler
     et les lecteurs d'écran l'ignorent.
   ===================================================================== */

export function initFlipCard() {
  const card = document.querySelector('[data-flipcard]');
  if (!card) return;

  const button = card.querySelector('[data-flip-button]');
  const buttonText = card.querySelector('[data-flip-text]');
  const front = card.querySelector('[data-face="front"]');
  const back = card.querySelector('[data-face="back"]');
  let pinned = false; // retournée par le bouton (reste retournée)

  function render(flipped) {
    card.classList.toggle('is-flipped', flipped);
    front.inert = flipped;
    back.inert = !flipped;
    button.setAttribute('aria-pressed', String(flipped));
    buttonText.textContent = flipped ? button.dataset.labelBack : button.dataset.labelFront;
  }

  button.addEventListener('click', () => {
    pinned = !card.classList.contains('is-flipped');
    render(pinned);
  });

  // Survol : seulement à la souris (pas au toucher)
  const inner = card.querySelector('.bizcard__inner');
  inner.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') render(true);
  });
  card.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !pinned) render(false);
  });

  render(false);
}
