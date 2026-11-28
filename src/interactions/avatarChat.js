/* =====================================================================
   AVATAR CHAT — ton avatar réagit à l'avancée du visiteur
   ---------------------------------------------------------------------
   Quand une nouvelle étape commence (événement « pipeline:stage ») :
   1. l'avatar change d'accessoire (data-pose),
   2. la bulle affiche « … » (il écrit),
   3. puis le message de l'étape apparaît.
   Le visiteur peut fermer la bulle (×) ou la rouvrir en cliquant
   sur l'avatar. Sur mobile, la bulle se replie toute seule.
   ===================================================================== */
import { cssDuration } from '../utils.js';

const AUTO_HIDE_MOBILE_MS = 4000; // sur mobile, la bulle se replie après 4 s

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

  /** L'avatar « écrit » puis envoie le message. */
  function say(text, pose) {
    clearTimeout(typingTimer);
    clearTimeout(hideTimer);
    svg.dataset.pose = pose;
    root.classList.add('is-reacting');
    setTimeout(() => root.classList.remove('is-reacting'), 700);

    if (userClosed) {
      msg.textContent = text;
      root.classList.add('has-unread'); // petite pastille « nouveau message »
      return;
    }

    setOpen(true);
    root.classList.add('is-typing');
    typingTimer = setTimeout(() => {
      root.classList.remove('is-typing');
      msg.textContent = text;
      if (isMobile()) hideTimer = setTimeout(() => setOpen(false), AUTO_HIDE_MOBILE_MS);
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
    say(first.avatar.says, first.avatar.pose);
  }, cssDuration('--delay-avatar'));
}
