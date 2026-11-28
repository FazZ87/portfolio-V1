/* =====================================================================
   AVATAR — il accompagne le visiteur
   ---------------------------------------------------------------------
   1. Dans le hero : sa bulle « Ah, un visiteur ! » apparaît après
      un court délai (--delay-avatar dans tokens.css).
   2. Quand on quitte le hero, il apparaît en bas à droite.
   3. À chaque section (événement « section:change »), il change
      d'accessoire, « écrit » (…) puis envoie son message.
      Il réagit aussi à certaines actions (« avatar:say »).
   Le visiteur peut fermer la bulle (×) ou cliquer sur l'avatar.
   La bulle se replie toute seule après quelques secondes. Sur mobile,
   elle ne s'ouvre pas d'elle-même : une pastille signale le message.
   ===================================================================== */
import { cssDuration, whenIntroOpen } from '../utils.js';

const AUTO_HIDE_MS = 6000;

/** La bulle de l'avatar du hero. */
function initHeroAvatar() {
  const hero = document.querySelector('[data-hero-avatar]');
  if (!hero) return;
  whenIntroOpen(() => setTimeout(() => hero.classList.add('is-talking'), cssDuration('--delay-avatar')));
}

export function initAvatarChat(content) {
  initHeroAvatar();

  const root = document.querySelector('[data-avatar-chat]');
  if (!root) return;

  const svg = root.querySelector('.avatar');
  const bubble = root.querySelector('[data-avatar-bubble]');
  const msg = root.querySelector('[data-avatar-msg]');
  const toggle = root.querySelector('[data-avatar-toggle]');
  const close = root.querySelector('[data-avatar-close]');
  const isMobile = () => window.matchMedia('(max-width: 639px)').matches;

  let userClosed = false;
  let typingTimer;
  let hideTimer;

  function setOpen(open) {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    bubble.hidden = !open;
    if (open) root.classList.remove('has-unread');
  }

  /** L'avatar « écrit » puis envoie le message. */
  function say(text, pose, important = false) {
    clearTimeout(typingTimer);
    clearTimeout(hideTimer);
    svg.dataset.pose = pose;
    root.classList.add('is-reacting');
    setTimeout(() => root.classList.remove('is-reacting'), 700);

    if (!root.classList.contains('is-visible')) {
      msg.textContent = text;
      return;
    }
    if (userClosed || (isMobile() && !important)) {
      msg.textContent = text;
      root.classList.add('has-unread');
      return;
    }

    setOpen(true);
    root.classList.add('is-typing');
    typingTimer = setTimeout(() => {
      root.classList.remove('is-typing');
      msg.textContent = text;
      hideTimer = setTimeout(() => setOpen(false), AUTO_HIDE_MS);
    }, cssDuration('--duration-typing'));
  }

  // Visible seulement quand le hero n'est plus à l'écran
  const heroSection = document.getElementById('accueil');
  if (heroSection) {
    new IntersectionObserver(
      ([entry]) => {
        const visible = !entry.isIntersecting;
        root.classList.toggle('is-visible', visible);
        if (!visible) setOpen(false);
      },
      { threshold: 0.15 },
    ).observe(heroSection);
  } else {
    root.classList.add('is-visible');
  }

  // Nouvelle section → nouveau message
  let lastId = '';
  document.addEventListener('section:change', (event) => {
    const { id } = event.detail;
    const line = content.avatar.sections[id];
    if (!line || id === lastId) return;
    lastId = id;
    // laisse le temps à l'avatar d'apparaître
    setTimeout(() => say(line.says, line.pose), 250);
  });

  // Réactions spéciales (email copié…)
  document.addEventListener('avatar:say', (event) => say(event.detail.text, event.detail.pose, true));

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
}
