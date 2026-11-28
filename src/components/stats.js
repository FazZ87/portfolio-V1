/* =====================================================================
   EN CHIFFRES — des papiers déchirés avec des compteurs animés
   + un bandeau d'outils qui défile (en CSS).
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';

function renderStat(s, i) {
  const rotate = [-3, 2, -1.5, 3][i % 4];
  return `
    <li class="stat paper paper--${s.color}" data-reveal="paper" style="--i: ${i}; --from-rotate: ${rotate * 3}deg; rotate: ${rotate}deg">
      <div class="paper__sheet torn ${i % 2 ? 'torn--b' : ''}">
        <p class="stat__value"><span data-count="${s.value}">${s.value}</span>${escapeHtml(s.suffix)}</p>
        <p class="stat__label">${escapeHtml(s.label)}</p>
      </div>
    </li>`;
}

function renderMarquee(tools) {
  const items = tools.map((t) => `<li class="chip">${escapeHtml(t)}</li>`).join('');
  // La liste est doublée pour que le défilement boucle sans trou
  return `
    <div class="marquee" data-reveal="fade">
      <ul class="marquee__track" role="list">${items}</ul>
      <ul class="marquee__track" role="list" aria-hidden="true">${items}</ul>
    </div>`;
}

export function renderStats(content) {
  const c = content.chiffres;
  return renderSection({
    id: 'chiffres',
    title: c.title,
    intro: c.intro,
    className: 'section--stats',
    body: `
      <ul class="stats" role="list" data-counters>${c.stats.map(renderStat).join('')}</ul>
      <div class="tools">
        <p class="tools__title" data-reveal>${richText(c.toolsTitle)}</p>
        ${renderMarquee(c.tools)}
      </div>`,
  });
}
