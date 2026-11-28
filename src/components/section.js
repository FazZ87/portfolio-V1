/* =====================================================================
   SECTION — gabarit commun : titre centré (animé mot par mot),
   phrase d'intro, puis le contenu propre à la section.
   ===================================================================== */
import { richText, splitTitle } from '../utils.js';

export function renderSection({ id, title, intro = '', body, className = '' }) {
  return `
  <section class="section ${className}" id="${id}" data-section tabindex="-1" aria-labelledby="${id}-title">
    <div class="container">
      <header class="section__header">
        <h2 class="section__title split" id="${id}-title" data-split>${splitTitle(title)}</h2>
        ${intro ? `<p class="section__intro" data-reveal style="--i: 3">${richText(intro)}</p>` : ''}
      </header>
      ${body}
    </div>
  </section>`;
}
