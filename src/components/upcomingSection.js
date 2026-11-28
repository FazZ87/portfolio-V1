/* =====================================================================
   SECTION PROVISOIRE 🚧 — sera remplacée par les vraies sections
   (Qualification, Découverte, Démo, Objections, Closing)
   aux prochaines étapes du chantier.
   ===================================================================== */
import { escapeHtml } from '../utils.js';

export function renderUpcomingSection(stage, index, content) {
  const data = content.upcoming[stage.id] || {};
  return `
  <section class="section section--upcoming" id="${stage.id}" data-stage-section tabindex="-1"
    aria-labelledby="${stage.id}-title">
    <div class="container reveal">
      <p class="eyebrow">${escapeHtml(content.header.stepWord)} ${index + 1} · ${escapeHtml(stage.label)}</p>
      <h2 class="section__title" id="${stage.id}-title">${escapeHtml(data.title || stage.label)}</h2>
      <p class="section__wip">${escapeHtml(content.upcoming.wip)}</p>
    </div>
  </section>`;
}
