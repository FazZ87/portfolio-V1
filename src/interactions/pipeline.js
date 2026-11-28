/* =====================================================================
   PIPELINE — synchronise la barre du header avec le scroll
   ---------------------------------------------------------------------
   - Repère la section visible au milieu de l'écran (IntersectionObserver)
   - Allume l'étape correspondante, coche les étapes passées
   - Met à jour la version compacte (mobile) et la fine barre de progression
   - Sur mobile, le bouton compact ouvre / ferme la liste des étapes
   ===================================================================== */

export function initPipeline(content) {
  const nav = document.querySelector('[data-pipeline]');
  if (!nav) return;

  const stages = content.pipeline;
  const steps = [...nav.querySelectorAll('.pipeline__step')];
  const fill = document.querySelector('[data-pipeline-fill]');
  const toggle = nav.querySelector('.pipeline__compact');
  const compact = {
    index: nav.querySelector('[data-compact-index]'),
    proba: nav.querySelector('[data-compact-proba]'),
    label: nav.querySelector('[data-compact-label]'),
  };

  let currentId = null;

  /** Allume l'étape « id » dans la barre. */
  function setActive(id) {
    if (id === currentId) return;
    currentId = id;
    const activeIndex = stages.findIndex((s) => s.id === id);
    const stage = stages[activeIndex];

    steps.forEach((step, i) => {
      step.classList.toggle('is-done', i < activeIndex);
      step.classList.toggle('is-active', i === activeIndex);
      const link = step.querySelector('a');
      if (i === activeIndex) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });

    compact.index.textContent = activeIndex + 1;
    compact.proba.textContent = stage.probability;
    compact.label.textContent = stage.label;
    if (fill) fill.style.setProperty('--progress', stage.probability / 100);
    nav.style.setProperty('--active-index', activeIndex);
  }

  /* --- 1. Observer les sections --- */
  const sections = stages.map((s) => document.getElementById(s.id)).filter(Boolean);

  // On regarde une fine bande au milieu de l'écran :
  // la section qui la traverse est l'étape active.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => observer.observe(section));

  // Tout en bas de la page → dernière étape (Closing), même si elle est courte
  window.addEventListener(
    'scroll',
    () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) setActive(stages[stages.length - 1].id);
    },
    { passive: true },
  );

  setActive(stages[0].id);

  /* --- 2. Menu compact (mobile) --- */
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Fermer après avoir choisi une étape
  nav.querySelectorAll('[data-stage-link]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  // Fermer avec Échap ou en cliquant ailleurs
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) setOpen(false);
  });
}
