/* =====================================================================
   PARCOURS + FORMATION
   ---------------------------------------------------------------------
   Parcours : des cartes reliées par un trait à l'encre qui passe par
   chaque pastille et se dessine au fil du scroll
   (interactions/drawPath.js).
   Formation : une feuille de cahier scotchée.
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';
import { paper, tape } from './collage.js';

function renderExperience(item, i) {
  const side = i % 2 === 0 ? 'left' : 'right';
  const results = item.results.map((r) => `<li class="chip">${escapeHtml(r)}</li>`).join('');
  return `
    <li class="xp xp--${side}" data-reveal="${side}">
      <span class="xp__pin xp__pin--${item.color}" aria-hidden="true"></span>
      <article class="xp__card card">
        <div class="xp__top">
          <p class="xp__dates">${escapeHtml(item.dates)}</p>
          <span class="xp__type xp__type--${item.color}">${escapeHtml(item.type)}</span>
        </div>
        <h3 class="xp__company">${escapeHtml(item.company)}</h3>
        <p class="xp__role">${escapeHtml(item.role)}</p>
        <p class="xp__text">${richText(item.text)}</p>
        <ul class="xp__results" role="list">${results}</ul>
      </article>
    </li>`;
}

/** Le trait à l'encre : son tracé est calculé en JS pour relier les pastilles. */
function renderPath() {
  return `
    <svg class="xp-path" aria-hidden="true" focusable="false">
      <path class="xp-path__line" data-draw d=""/>
    </svg>`;
}

export function renderParcours(content) {
  const p = content.parcours;
  return renderSection({
    id: 'parcours',
    title: p.title,
    intro: p.intro,
    className: 'section--parcours',
    body: `
      <div class="timeline" data-draw-container>
        ${renderPath()}
        <ol class="timeline__list">${p.items.map(renderExperience).join('')}</ol>
      </div>`,
  });
}

export function renderFormation(content) {
  const f = content.formation;
  const learn = f.learn.map((l, i) => `<li data-reveal="fade" style="--i: ${i + 2}">${escapeHtml(l)}</li>`).join('');
  return renderSection({
    id: 'formation',
    title: f.title,
    intro: f.intro,
    className: 'section--formation',
    body: `
      <div class="formation">
        ${paper({ color: 'periwinkle', altEdge: true, className: 'formation__paper', parallax: 0.1 })}
        <article class="notebook" data-reveal="paper" style="--from-rotate: 6deg">
          ${tape('notebook__tape notebook__tape--left', 'mint')}
          ${tape('notebook__tape notebook__tape--right')}
          <div class="notebook__head">
            <p class="notebook__dates">${escapeHtml(f.dates)}</p>
            <h3 class="notebook__degree">${escapeHtml(f.degree)}</h3>
            <p class="notebook__school">${escapeHtml(f.school)}</p>
            <p class="notebook__track">${escapeHtml(f.track)}</p>
          </div>
          <div class="notebook__learn">
            <p class="notebook__learn-title">${escapeHtml(f.learnTitle)}</p>
            <ul class="notebook__list" role="list">${learn}</ul>
          </div>
          <p class="notebook__note">${richText(f.note)}</p>
        </article>
      </div>`,
  });
}
