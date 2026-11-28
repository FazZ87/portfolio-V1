/* =====================================================================
   EXPERTISES — « Ce que j'apporte à une équipe »
   Des cartes blanches avec un bandeau de papier déchiré coloré.
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';

export function renderExpertises(content) {
  const e = content.expertises;
  const cards = e.items
    .map((item, i) => {
      const tools = item.tools.map((t) => `<li class="chip">${escapeHtml(t)}</li>`).join('');
      return `
      <li class="skill card" data-reveal style="--i: ${i}">
        <div class="skill__band paper--${item.color} torn--x torn ${i % 2 ? 'torn--b' : ''}" aria-hidden="true">
          <span class="skill__num">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <div class="skill__body">
          <h3 class="skill__title">${escapeHtml(item.title)}</h3>
          <p class="skill__text">${richText(item.text)}</p>
          <p class="skill__tools-label">${escapeHtml(e.toolsLabel)}</p>
          <ul class="skill__tools" role="list">${tools}</ul>
        </div>
      </li>`;
    })
    .join('');

  return renderSection({
    id: 'expertises',
    title: e.title,
    intro: e.intro,
    className: 'section--skills',
    body: `<ul class="skills" role="list">${cards}</ul>`,
  });
}
