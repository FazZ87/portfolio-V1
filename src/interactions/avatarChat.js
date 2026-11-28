/* =====================================================================
   AVATAR CHAT — ton avatar réagit à l'avancée du visiteur
   ---------------------------------------------------------------------
   Quand une nouvelle étape commence (événement « pipeline:stage ») :
   1. l'avatar change d'accessoire (data-pose),
   2. la bulle affiche « … » (il écrit),
   3. puis le message de l'étape apparaît.
   Il réagit aussi à certaines actions (événement « avatar:say »).
   Le visiteur peut fermer la bulle (×) ou la rouvrir en cliquant
   sur l'avatar. La bulle se replie toute seule après quelques secondes.
   ===================================================================== */
import { cssDuration } from '../utils.js';

// La bulle se replie toute seule pour ne pas cacher le contenu
const AUTO_HIDE_MOBILE_MS = 4000;
const AUTO_HIDE_DESKTOP_MS = 7000;

export function initAvatarChat(content) {
  const root = document.querySelector('[data-avatar-chat]');
  if (!root) return;

  const svg = root.querySelector('.avatar');
  const bubble = root.querySelector('[data-avatar-bubble]');
  const msg = root.querySelector('[data-avatar-msg]');
  const toggle = root.querySelector('[data-avatar-toggle]');
  const close = root.querySelector('[data-avatar-close]');
  const isMobile = () => window.matchMedia('(max-width: 639px)').matches;

  let userClosed = false; // le visiteur a fermé la bulle lui-même
  let typingTimer;
  let hideTimer;
  let lastIndex = -1;

  function setOpen(open) {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    bubble.hidden = !open;
    if (open) root.classList.remove('has-unread');
  }

  /**
   * L'avatar « écrit » puis envoie le message.
   * important = true : la bulle s'ouvre même sur mobile
   * (bonjour, simulateur, signature). Sinon, sur mobile, l'avatar
   * change juste d'accessoire et affiche une pastille « nouveau message ».
   */
  function say(text, pose, important = false) {
    clearTimeout(typingTimer);
    clearTimeout(hideTimer);
    svg.dataset.pose = pose;
    root.classList.add('is-reacting');
    setTimeout(() => root.classList.remove('is-reacting'), 700);

    if (userClosed || (isMobile() && !important)) {
      msg.textContent = text;
      root.classList.add('has-unread'); // petite pastille « nouveau message »
      return;
    }

    setOpen(true);
    root.classList.add('is-typing');
    typingTimer = setTimeout(() => {
      root.classList.remove('is-typing');
      msg.textContent = text;
      const delay = isMobile() ? AUTO_HIDE_MOBILE_MS : AUTO_HIDE_DESKTOP_MS;
      hideTimer = setTimeout(() => setOpen(false), delay);
    }, cssDuration('--duration-typing'));
  }

  // Nouvelle étape du pipeline
  document.addEventListener('pipeline:stage', (event) => {
    const { index, stage } = event.detail;
    if (index === lastIndex) return;
    lastIndex = index;
    if (!root.classList.contains('is-ready')) return; // le 1er message est géré plus bas
    say(stage.avatar.says, stage.avatar.pose);
  });

  // Réactions spéciales (simulateur testé, bon de commande signé…)
  document.addEventListener('avatar:say', (event) => {
    if (!root.classList.contains('is-ready')) return;
    say(event.detail.text, event.detail.pose, true);
  });

  toggle.addEventListener('click', () => {
    const open = !root.classList.contains('is-open');
    userClosed = !open;
    clearTimeout(hideTimer);
    setOpen(open);
  });

  close.addEventListener('click', () => {
    userClosed = true;
    setOpen(false);
    toggle.focus();
  });

  // Apparition : l'avatar arrive, puis dit bonjour
  setOpen(false);
  setTimeout(() => {
    root.classList.add('is-ready');
    const first = content.pipeline[Math.max(lastIndex, 0)];
    say(first.avatar.says, first.avatar.pose, true);
  }, cssDuration('--delay-avatar'));
}
