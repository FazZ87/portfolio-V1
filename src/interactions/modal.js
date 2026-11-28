/* =====================================================================
   FENÊTRES DE DÉTAIL DES PROJETS (balise <dialog>)
   ---------------------------------------------------------------------
   <dialog> gère tout seul le clavier : Échap ferme, le focus reste
   dans la fenêtre. On ajoute : ouverture au clic, fermeture au clic
   sur le fond, et retour du focus sur la carte d'origine.
   ===================================================================== */

export function initModals() {
  document.querySelectorAll('[data-modal-open]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.modalOpen);
    if (!dialog || typeof dialog.showModal !== 'function') return;

    button.addEventListener('click', () => {
      dialog.showModal();
      document.documentElement.classList.add('has-modal'); // bloque le scroll de la page
    });

    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('has-modal');
      button.focus();
    });

    // Clic sur le fond sombre (en dehors de la fenêtre) → fermer
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', () => dialog.close());
    });
  });
}
