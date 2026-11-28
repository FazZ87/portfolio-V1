/* =====================================================================
   FIL DU DEAL — la ligne qui relie les étapes 2 à 6
   ---------------------------------------------------------------------
   - renderThread()      : enveloppe les sections et dessine la ligne
   - renderStageMarker() : le jalon en haut de chaque section
                           (rond numéroté + « Étape 02 · Qualification »)
   La ligne se remplit au scroll et les jalons s'allument :
   voir src/interactions/thread.js.
   ===================================================================== */
import { escapeHtml } from '../utils.js';
import { icons } from './icons.js';

export function renderThread(sectionsHtml, enabled = true) {
  if (!enabled) return `<div class="thread thread--off">${sectionsHtml}</div>`;
  return `
    <div class="thread" data-thread>
      <div class="thread__line" aria-hidden="true">
        <span class="thread__fill" data-thread-fill></span>
      </div>
      ${sectionsHtml}
    </div>`;
}

export function renderStageMarker(stage, index, content) {
  const num = String(index + 1).padStart(2, '0');

  // Format classique : un simple petit titre au-dessus de la section
  if (!content.settings.pipelineUi) {
    return `<p class="section__eyebrow">${num} · ${escapeHtml(stage.navLabel)}</p>`;
  }

  return `
    <div class="stage-marker" data-thread-node>
      <span class="stage-marker__node" aria-hidden="true">
        <span class="stage-marker__num">${num}</span>${icons.check}
      </span>
      <p class="stage-marker__label">
        ${escapeHtml(content.header.stageWord)} ${num} · <strong>${escapeHtml(stage.label)}</strong>
      </p>
      <span class="stage-marker__proba">${escapeHtml(content.header.probabilityLabel)} : ${stage.probability}&nbsp;%</span>
    </div>`;
}
