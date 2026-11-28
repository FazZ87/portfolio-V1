/* =====================================================================
   COPIER L'EMAIL — un clic copie l'adresse dans le presse-papiers
   et le bouton affiche « Adresse copiée ! » pendant 2 secondes.
   ===================================================================== */

export function initCopyEmail(content) {
  const root = document.querySelector('[data-copy]');
  const button = root?.querySelector('[data-copy-button]');
  if (!button || !navigator.clipboard) return;

  const label = button.querySelector('[data-copy-label]');
  const status = root.querySelector('[data-copy-status]');
  const initial = label.textContent;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copyText);
      label.textContent = button.dataset.labelDone;
      status.textContent = button.dataset.labelDone;
      button.classList.add('is-done');
      document.dispatchEvent(new CustomEvent('avatar:say', { detail: { text: content.avatar.emailCopied, pose: 'party' } }));
      setTimeout(() => {
        label.textContent = initial;
        button.classList.remove('is-done');
      }, 2000);
    } catch {
      // copie refusée par le navigateur : le lien mailto reste disponible
    }
  });
}
