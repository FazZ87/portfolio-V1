/* =====================================================================
   PIPELINE — synchronise la fiche deal (nav) avec le scroll
   ---------------------------------------------------------------------
   - Repère la section visible au milieu de l'écran (IntersectionObserver)
   - Met à jour la fiche deal : étape, %, prochaine action, segments,
     liste des étapes (passées = cochées, en cours = surlignée)
   - Prévient le reste du site (avatar…) avec l'événement
     « pipeline:stage » envoyé sur document.
   - Ouvre / ferme le menu déroulant de la fiche deal.
   ===================================================================== */

export function initPipeline(content) {
  const nav = document.querySelector('[data-pipeline]');
  if (!nav) return;

  const stages = content.pipeline;
  const toggle = nav.querySelector('.deal__toggle');
  const items = [...nav.querySelectorAll('.deal-stages__item')];
  const segments = [...nav.querySelectorAll('.deal__segment')];
  const fields = {
    stage: nav.querySelectorAll('[data-deal-stage]'),
    proba: nav.querySelectorAll('[data-deal-proba]'),
    next: nav.querySelectorAll('[data-deal-next]'),
    meter: nav.querySelector('[data-deal-meter]'),
  };

  let currentIndex = -1;

  /** Met la fiche deal à l'étape n° index. */
  function setActive(index) {
    if (index === currentIndex || index < 0) return;
    currentIndex = index;
    const stage = stages[index];

    fields.stage.forEach((el) => (el.textContent = stage.label));
    fields.proba.forEach((el) => (el.textContent = stage.probability));
    fields.next.forEach((el) => (el.textContent = stage.nextAction));
    if (fields.meter) fields.meter.style.setProperty('--progress', stage.probability / 100);

    segments.forEach((seg, i) => {
      seg.classList.toggle('is-done', i < index);
      seg.classList.toggle('is-active', i === index);
    });

    items.forEach((item, i) => {
      item.classList.toggle('is-done', i < index);
      item.classList.toggle('is-active', i === index);
      const link = item.querySelector('a');
      if (i === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });

    nav.classList.add('is-updated');
    setTimeout(() => nav.classList.remove('is-updated'), 600);

    document.dispatchEvent(new CustomEvent('pipeline:stage', { detail: { index, stage } }));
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

  /* --- 2. Menu déroulant --- */
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  nav.querySelectorAll('[data-stage-link]').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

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
