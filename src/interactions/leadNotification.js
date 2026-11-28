/* =====================================================================
   NOTIF « NOUVEAU LEAD DÉTECTÉ » — micro-animation du hero
   ---------------------------------------------------------------------
   1. la notif glisse et apparaît,
   2. puis la ligne « Bienvenue, c'est toi le lead 👀 » s'affiche.
   Les délais sont réglables dans tokens.css (--delay-notification,
   --delay-welcome).
   ===================================================================== */
import { cssDuration } from '../utils.js';

export function initLeadNotification() {
  const notif = document.querySelector('[data-lead-notif]');
  if (!notif) return;

  const showDelay = cssDuration('--delay-notification');
  const welcomeDelay = cssDuration('--delay-welcome');

  setTimeout(() => notif.classList.add('is-in'), showDelay);
  setTimeout(() => notif.classList.add('is-welcome'), showDelay + welcomeDelay);
}
