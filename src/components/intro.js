/* =====================================================================
   ANIMATION D'OUVERTURE — la feuille qui se déchire
   ---------------------------------------------------------------------
   Deux moitiés de papier crème couvrent l'écran :
   - en haut : ton nom (les lettres montent une à une) + un scotch
   - en bas : ton avatar en autocollant + une légende
   Puis la feuille se déchire et les 2 morceaux s'envolent
   (interactions/intro.js). Purement décoratif : aria-hidden.
   ===================================================================== */
import { escapeHtml } from '../utils.js';
import { paper, tape } from './collage.js';
import { renderAvatar } from './avatar.js';

/** Découpe le nom en lettres pour les faire monter une par une. */
function letters(text) {
  return [...text]
    .map((char, i) =>
      char === ' '
        ? '<span class="intro__space"> </span>'
        : `<span class="intro__letter" style="--l: ${i}">${escapeHtml(char)}</span>`,
    )
    .join('');
}

export function renderIntro(content) {
  const { intro } = content;
  if (!intro.enabled) return '';
  return `
  <div class="intro" data-intro aria-hidden="true">
    <div class="intro__half intro__half--top">
      <div class="intro__sheet">
        ${paper({ color: 'mint', pattern: 'grid', className: 'intro__piece intro__piece--1' })}
        ${paper({ color: 'periwinkle', altEdge: true, className: 'intro__piece intro__piece--2' })}
        <div class="intro__head">
          <p class="intro__kicker">${escapeHtml(intro.kicker)}</p>
          <p class="intro__name">${tape('intro__tape')}<span class="intro__name-text">${letters(intro.name)}</span></p>
        </div>
      </div>
    </div>
    <div class="intro__half intro__half--bottom">
      <div class="intro__sheet">
        ${paper({ color: 'marigold', pattern: 'lines', className: 'intro__piece intro__piece--3' })}
        <div class="intro__foot">
          <div class="intro__sticker">${renderAvatar('none', 'intro')}</div>
          <p class="intro__caption">${escapeHtml(intro.caption)}</p>
        </div>
      </div>
    </div>
  </div>`;
}
