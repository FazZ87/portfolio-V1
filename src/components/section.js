/* =====================================================================
   SECTION — gabarit commun à toutes les sections (sauf le hero)
   ---------------------------------------------------------------------
   jalon (ou petit titre) + titre + intro + contenu propre à la section
   ===================================================================== */
import { richText } from '../utils.js';
import { renderStageMarker } from './stageMarker.js';

/**
 * @param {object} stage    l'étape (content.pipeline[i])
 * @param {number} index    sa position (0 à 5)
 * @param {object} content  tout content.js
 * @param {object} opts     { title, intro, body, className }
 */
export function renderSection(stage, index, content, { title, intro, body, className = '' }) {
  return `
  <section class="section ${className}" id="${stage.id}" data-stage-section tabindex="-1"
    aria-labelledby="${stage.id}-title">
    ${renderStageMarker(stage, index, content)}
    <div class="section__body">
      <header class="section__header reveal">
        <h2 class="section__title" id="${stage.id}-title">${richText(title)}</h2>
        ${intro ? `<p class="section__intro">${richText(intro)}</p>` : ''}
      </header>
      ${body}
    </div>
  </section>`;
}

/** Sous-titre (h3) utilisé à l'intérieur des sections. */
export function subTitle(text, id = '') {
  return `<h3 class="subsection__title reveal"${id ? ` id="${id}"` : ''}>${richText(text)}</h3>`;
}
