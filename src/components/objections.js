/* =====================================================================
   OBJECTIONS — FAQ en accordéon
   ---------------------------------------------------------------------
   Utilise les balises natives <details>/<summary> : accessibles au
   clavier et aux lecteurs d'écran sans JavaScript. Le tag
   « Objection traitée ✅ » apparaît quand une question est ouverte.
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';
import { icons } from './icons.js';

export function renderObjections(stage, index, content) {
  const o = content.objections;
  const items = o.items
    .map(
      (item, i) => `
      <details class="faq__item reveal" name="faq">
        <summary class="faq__question">
          <span class="faq__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span class="faq__q">${escapeHtml(item.q)}</span>
          <span class="faq__icon" aria-hidden="true">${icons.plus}</span>
        </summary>
        <div class="faq__answer">
          <span class="faq__tag">${escapeHtml(o.handledTag)}</span>
          <p>${richText(item.a)}</p>
        </div>
      </details>`,
    )
    .join('');

  return renderSection(stage, index, content, {
    title: o.title,
    intro: o.intro,
    className: 'section--objections',
    body: `<div class="faq">${items}</div>`,
  });
}
