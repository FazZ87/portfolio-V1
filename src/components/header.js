/* =====================================================================
   HEADER — logo, barre de pipeline (6 étapes) et bouton « call »
   ---------------------------------------------------------------------
   - Grand écran : les 6 étapes sont visibles et cliquables.
   - Mobile : un bouton compact « Étape X/6 · nom » ouvre la liste.
   L'étape active est mise à jour par src/interactions/pipeline.js.
   ===================================================================== */
import { escapeHtml, EXTERNAL } from '../utils.js';
import { icons } from './icons.js';

/** Une étape de la barre (un rond numéroté + son nom). */
function renderStep(stage, index) {
  return `
    <li class="pipeline__step" data-stage="${stage.id}">
      <a class="pipeline__link" href="#${stage.id}" data-stage-link="${stage.id}">
        <span class="pipeline__dot" aria-hidden="true">
          <span class="pipeline__num">${index + 1}</span>
          <span class="pipeline__check">${icons.check}</span>
        </span>
        <span class="pipeline__label">${escapeHtml(stage.label)}</span>
      </a>
    </li>`;
}

/** Le bouton compact affiché sur mobile. */
function renderCompact(content) {
  const { header, pipeline } = content;
  const first = pipeline[0];
  return `
    <button class="pipeline__compact" type="button" aria-expanded="false" aria-controls="pipeline-steps">
      <span class="pipeline__compact-text">
        <span class="pipeline__compact-meta">
          ${escapeHtml(header.stepWord)} <span data-compact-index>1</span>/${pipeline.length}
          · ${escapeHtml(header.probabilityWord)} <span data-compact-proba>${first.probability}</span>&nbsp;%
        </span>
        <span class="pipeline__compact-label" data-compact-label>${escapeHtml(first.label)}</span>
      </span>
      <span class="visually-hidden">${escapeHtml(header.menuOpenLabel)}</span>
      ${icons.chevron}
    </button>`;
}

export function renderHeader(content) {
  const { header, person, links, pipeline } = content;
  return `
  <header class="site-header" data-header>
    <div class="site-header__inner container">
      <a class="site-header__logo" href="#prospection" aria-label="${escapeHtml(header.logoLabel)}">
        ${escapeHtml(person.initials)}
      </a>

      <nav class="pipeline" aria-label="${escapeHtml(header.pipelineLabel)}" data-pipeline>
        ${renderCompact(content)}
        <ol class="pipeline__steps" id="pipeline-steps">
          ${pipeline.map(renderStep).join('')}
        </ol>
      </nav>

      <a class="btn btn--primary btn--small site-header__cta" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
        ${icons.phone}
        <span class="site-header__cta-full">${escapeHtml(header.cta)}</span>
        <span class="site-header__cta-short" aria-hidden="true">${escapeHtml(header.ctaShort)}</span>
      </a>
    </div>
    <div class="pipeline__track" aria-hidden="true"><span class="pipeline__fill" data-pipeline-fill></span></div>
  </header>`;
}
