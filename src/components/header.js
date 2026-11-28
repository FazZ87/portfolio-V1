/* =====================================================================
   NAV FLOTTANTE + FICHE DEAL
   ---------------------------------------------------------------------
   Une barre en forme de pilule, posée en haut de l'écran :
   - à gauche : ta photo + ton nom (retour en haut)
   - au centre : la « fiche deal » façon CRM (si settings.pipelineUi
     vaut true dans content.js). Elle affiche l'étape en cours et la
     probabilité de closing. Un clic l'ouvre : prochaine action + les
     6 étapes cliquables. Sinon : une nav classique avec des liens.
   - à droite : le bouton « On cale un call ? »
   Tout est mis à jour par src/interactions/pipeline.js.
   ===================================================================== */
import { escapeHtml, EXTERNAL } from '../utils.js';
import { icons } from './icons.js';

/** Une étape dans la liste déroulante. */
function renderStageLink(stage, index) {
  const num = String(index + 1).padStart(2, '0');
  return `
    <li class="deal-stages__item" data-stage="${stage.id}">
      <a class="deal-stages__link" href="#${stage.id}" data-stage-link="${stage.id}">
        <span class="deal-stages__node" aria-hidden="true">
          <span class="deal-stages__num">${num}</span>${icons.check}
        </span>
        <span class="deal-stages__label">${escapeHtml(stage.label)}</span>
        <span class="deal-stages__proba">${stage.probability}&nbsp;%</span>
      </a>
    </li>`;
}

/** Les 6 petits segments de progression dans la pilule. */
function renderSegments(pipeline) {
  return pipeline.map(() => '<span class="deal__segment"></span>').join('');
}

/** Version « pipeline » : la fiche deal au centre de la nav. */
function renderDeal(content) {
  const { header, pipeline } = content;
  const first = pipeline[0];
  return `
      <nav class="deal" aria-label="${escapeHtml(header.navLabel)}" data-pipeline data-dropdown>
        <button class="deal__toggle" type="button" aria-expanded="false" aria-controls="deal-panel" data-dropdown-toggle>
          <span class="deal__text">
            <span class="deal__title">${escapeHtml(header.dealTitle)}</span>
            <span class="deal__stage">
              <span class="visually-hidden">${escapeHtml(header.stageWord)} :</span>
              <span data-deal-stage>${escapeHtml(first.label)}</span>
              <span class="deal__sep" aria-hidden="true">·</span>
              <span data-deal-proba>${first.probability}</span>&nbsp;%
            </span>
          </span>
          <span class="deal__segments" aria-hidden="true">${renderSegments(pipeline)}</span>
          ${icons.chevron}
        </button>

        <div class="deal__panel" id="deal-panel">
          <div class="deal__summary">
            <p class="deal__panel-title">${escapeHtml(header.dealTitle)}</p>
            <div class="deal__row">
              <span>${escapeHtml(header.probabilityLabel)}</span>
              <strong><span data-deal-proba>${first.probability}</span>&nbsp;%</strong>
            </div>
            <div class="deal__meter" aria-hidden="true"><span class="deal__meter-fill" data-deal-meter></span></div>
            <div class="deal__row">
              <span>${escapeHtml(header.nextActionLabel)}</span>
              <strong data-deal-next>${escapeHtml(first.nextAction)}</strong>
            </div>
          </div>
          <p class="deal__stages-title">${escapeHtml(header.stagesTitle)}</p>
          <ol class="deal-stages">
            ${pipeline.map(renderStageLink).join('')}
          </ol>
        </div>
      </nav>`;
}

/** Version classique : des liens simples (+ menu déroulant sur mobile). */
function renderSimpleNav(content) {
  const { header, pipeline } = content;
  const links = pipeline
    .slice(1)
    .map(
      (stage) => `
        <li><a class="menu__link" href="#${stage.id}" data-stage-link="${stage.id}">${escapeHtml(stage.navLabel)}</a></li>`,
    )
    .join('');
  return `
      <nav class="menu" aria-label="${escapeHtml(header.navLabel)}" data-dropdown>
        <button class="menu__toggle" type="button" aria-expanded="false" aria-controls="menu-panel" data-dropdown-toggle>
          ${escapeHtml(header.menuLabel)} ${icons.chevron}
        </button>
        <ul class="menu__list" id="menu-panel">${links}</ul>
      </nav>`;
}

export function renderHeader(content) {
  const { header, person, links, settings, site } = content;

  return `
  <header class="nav" data-header>
    <div class="nav__bar">
      <a class="nav__brand" href="#prospection" aria-label="${escapeHtml(`${person.firstName} ${person.lastName} — ${header.homeLabel}`)}">
        <img class="nav__photo" src="${escapeHtml(person.photo)}" alt="" width="32" height="32" decoding="async">
        <span class="nav__name">${escapeHtml(person.firstName)}<span class="nav__lastname"> ${escapeHtml(person.lastName)}</span></span>
      </a>

      ${settings.pipelineUi ? renderDeal(content) : renderSimpleNav(content)}

      <a class="btn btn--primary btn--small nav__cta" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
        ${icons.phone}
        <span class="nav__cta-full">${escapeHtml(header.cta)}</span>
        <span class="visually-hidden"> ${escapeHtml(site.newTab)}</span>
      </a>
    </div>
  </header>`;
}
