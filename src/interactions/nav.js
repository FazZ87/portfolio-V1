/* =====================================================================
   NAV — menu mobile + lien actif + section en cours
   ---------------------------------------------------------------------
   - Ouvre / ferme le menu sur mobile (Échap et clic à côté ferment)
   - Repère la section visible au milieu de l'écran, souligne son lien
     et prévient le reste du site (avatar) avec « section:change ».
   - Ajoute .is-scrolled à la nav dès qu'on quitte le haut de page.
   ===================================================================== */

function initMenu() {
  const menu = document.querySelector('[data-menu]');
  const toggle = menu?.querySelector('[data-menu-toggle]');
  if (!toggle) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) setOpen(false);
  });
}

function initActiveSection() {
  const links = [...document.querySelectorAll('[data-nav-link]')];
  let current = '';

  const setCurrent = (id) => {
    if (id === current) return;
    current = id;
    links.forEach((l) => {
      if (l.dataset.navLink === id) l.setAttribute('aria-current', 'location');
      else l.removeAttribute('aria-current');
    });
    document.dispatchEvent(new CustomEvent('section:change', { detail: { id } }));
  };

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('[data-section]').forEach((s) => observer.observe(s));
}

function initScrolledState() {
  const nav = document.querySelector('[data-nav]');
  if (!nav) return;
  const update = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function initNav() {
  initMenu();
  initActiveSection();
  initScrolledState();
}
