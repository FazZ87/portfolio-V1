/* =====================================================================
   PIPELINE — suit la section visible et met la nav à jour
   ---------------------------------------------------------------------
   - Repère la section visible au milieu de l'écran (IntersectionObserver)
   - Fiche deal (si pipelineUi) : étape, %, prochaine action, segments,
     liste des étapes (passées = cochées, en cours = surlignée)
   - Nav classique (sinon) : souligne le lien de la section en cours
   - Prévient le reste du site (avatar…) avec l'événement
     « pipeline:stage » envoyé sur document.
   - Ouvre / ferme le menu déroulant (fiche deal ou menu mobile).
   ===================================================================== */

/** Met à jour la fiche deal (format pipeline). */
function updateDeal(nav, stages, index) {
  const stage = stages[index];
  nav.querySelectorAll('[data-deal-stage]').forEach((el) => (el.textContent = stage.label));
  nav.querySelectorAll('[data-deal-proba]').forEach((el) => (el.textContent = stage.probability));
  nav.querySelectorAll('[data-deal-next]').forEach((el) => (el.textContent = stage.nextAction));
  nav.querySelector('[data-deal-meter]')?.style.setProperty('--progress', stage.probability / 100);

  nav.querySelectorAll('.deal__segment').forEach((seg, i) => {
    seg.classList.toggle('is-done', i < index);
    seg.classList.toggle('is-active', i === index);
  });

  nav.querySelectorAll('.deal-stages__item').forEach((item, i) => {
    item.classList.toggle('is-done', i < index);
    item.classList.toggle('is-active', i === index);
  });

  nav.classList.add('is-updated');
  setTimeout(() => nav.classList.remove('is-updated'), 600);
}

/** Marque le lien de la section en cours (aria-current). */
function updateLinks(stages, index) {
  document.querySelectorAll('[data-stage-link]').forEach((link) => {
    if (link.dataset.stageLink === stages[index].id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

/** Menu déroulant générique (fiche deal ou menu mobile). */
function initDropdown(root) {
  const toggle = root.querySelector('[data-dropdown-toggle]');
  if (!toggle) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  root.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!root.contains(event.target)) setOpen(false);
  });
}

export function initPipeline(content) {
  const stages = content.pipeline;
  const deal = document.querySelector('[data-pipeline]');
  let currentIndex = -1;

  function setActive(index) {
    if (index === currentIndex || index < 0) return;
    currentIndex = index;
    if (deal) updateDeal(deal, stages, index);
    updateLinks(stages, index);
    document.dispatchEvent(new CustomEvent('pipeline:stage', { detail: { index, stage: stages[index] } }));
  }

  /* --- 1. Observer les sections --- */
  const sections = stages.map((s) => document.getElementById(s.id)).filter(Boolean);

  // Une fine bande au milieu de l'écran : la section qui la traverse est l'étape en cours
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(stages.findIndex((s) => s.id === entry.target.id));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => observer.observe(section));

  // Tout en bas de la page → dernière étape, même si la section est courte
  window.addEventListener(
    'scroll',
    () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom) setActive(stages.length - 1);
    },
    { passive: true },
  );

  setActive(0);

  /* --- 2. Menus déroulants --- */
  document.querySelectorAll('[data-dropdown]').forEach(initDropdown);
}
