/* =====================================================================
   SECTION PROVISOIRE 🚧 — sera remplacée par les vraies sections
   (Qualification, Découverte, Démo, Objections, Closing)
   aux prochaines étapes du chantier.
   ===================================================================== */
import { richText } from '../utils.js';
import { renderStageMarker } from './stageMarker.js';

export function renderUpcomingSection(stage, index, content) {
  const data = content.upcoming[stage.id] || {};
  return `
  <section class="section section--upcoming" id="${stage.id}" data-stage-section tabindex="-1"
    aria-labelledby="${stage.id}-title">
    ${renderStageMarker(stage, index, content)}
    <div class="section__body reveal">
      <h2 class="section__title" id="${stage.id}-title">${richText(data.title || stage.label)}</h2>
      <p class="section__wip">${richText(content.upcoming.wip)}</p>
    </div>
  </section>`;
}
