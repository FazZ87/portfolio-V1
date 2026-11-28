/* =====================================================================
   FAQ — « Une question ? Demande-moi. »
   Balises natives <details>/<summary> : accessibles au clavier sans JS.
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';
import { icons } from './icons.js';

export function renderFaq(content) {
  const f = content.faq;
  const items = f.items
    .map(
      (item, i) => `
      <details class="faq__item" name="faq" data-reveal style="--i: ${i}"${i === 0 ? ' open' : ''}>
        <summary class="faq__question">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq__icon" aria-hidden="true">${icons.plus}</span>
        </summary>
        <div class="faq__answer"><p>${richText(item.a)}</p></div>
      </details>`,
    )
    .join('');

  return renderSection({
    id: 'faq',
    title: f.title,
    className: 'section--faq',
    body: `<div class="faq card">${items}</div>`,
  });
}
