/* =====================================================================
   NOTIF « NOUVEAU LEAD DÉTECTÉ » — micro-animation du hero
   La notif glisse et apparaît après un court délai
   (réglable dans tokens.css : --delay-notification).
   ===================================================================== */
import { cssDuration } from '../utils.js';

export function initLeadNotification() {
  const notif = document.querySelector('[data-lead-notif]');
  if (!notif) return;
  setTimeout(() => {
    notif.classList.add('is-in');
    // la carte « Toi » arrive dans la colonne Prospection du faux CRM
    document.querySelector('.hero')?.classList.add('is-ready');
  }, cssDuration('--delay-notification'));
}
