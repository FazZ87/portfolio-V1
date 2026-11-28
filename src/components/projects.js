/* =====================================================================
   PROJETS — cartes collage + fenêtre de détail (<dialog>)
   → interactions/modal.js
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';
import { paper, tape } from './collage.js';
import { icons } from './icons.js';

function renderCard(p, i, projets) {
  const tilt = [-1.5, 1, -0.5][i % 3];
  return `
    <li class="project" data-reveal="paper" style="--i: ${i}; --from-rotate: ${tilt * 4}deg">
      <div class="project__visual">
        ${paper({ color: p.color, pattern: i === 1 ? 'lines' : i === 2 ? 'grid' : 'dots', altEdge: i % 2 === 1, className: 'project__paper' })}
        ${tape('project__tape', i === 0 ? 'mint' : i === 1 ? 'periwinkle' : '')}
        <img class="project__img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" width="480" height="300" loading="lazy" decoding="async" style="rotate: ${tilt}deg">
      </div>
      <div class="project__body">
        <p class="project__tag">${escapeHtml(p.tag)}</p>
        <h3 class="project__title">${escapeHtml(p.title)}</h3>
        <p class="project__summary">${richText(p.summary)}</p>
        <button class="btn btn--primary btn--small project__open" type="button" aria-haspopup="dialog" data-modal-open="modal-${p.id}">
          ${escapeHtml(projets.openLabel)}<span class="visually-hidden"> : ${escapeHtml(p.title)}</span> ${icons.arrow}
        </button>
      </div>
    </li>`;
}

function renderModal(p, projets) {
  const h = projets.headings;
  const d = p.details;
  const list = (items) => `<ul class="modal__list">${items.map((it) => `<li>${richText(it)}</li>`).join('')}</ul>`;
  const chips = (items, cls = '') =>
    `<ul class="modal__chips" role="list">${items.map((it) => `<li class="chip ${cls}">${escapeHtml(it)}</li>`).join('')}</ul>`;
  return `
    <dialog class="modal" id="modal-${p.id}" aria-labelledby="modal-${p.id}-title">
      <header class="modal__head modal__head--${p.color}">
        <p class="eyebrow">${escapeHtml(p.tag)}</p>
        <h3 class="modal__title" id="modal-${p.id}-title">${escapeHtml(p.title)}</h3>
        <p class="modal__summary">${richText(p.summary)}</p>
        <button class="modal__close" type="button" data-modal-close aria-label="${escapeHtml(projets.closeLabel)}">${icons.close}</button>
      </header>
      <div class="modal__content">
        <section><h4>${escapeHtml(h.context)}</h4><p>${richText(d.context)}</p></section>
        <section><h4>${escapeHtml(h.role)}</h4><p>${richText(d.role)}</p></section>
        <section><h4>${escapeHtml(h.actions)}</h4>${list(d.actions)}</section>
        <section><h4>${escapeHtml(h.results)}</h4>${chips(d.results, 'chip--result')}</section>
        <section><h4>${escapeHtml(h.tools)}</h4>${chips(d.tools)}</section>
      </div>
    </dialog>`;
}

export function renderProjects(content) {
  const p = content.projets;
  return renderSection({
    id: 'projets',
    title: p.title,
    intro: p.intro,
    className: 'section--projects',
    body: `<ul class="projects" role="list">${p.items.map((it, i) => renderCard(it, i, p)).join('')}</ul>`,
  });
}

export function renderProjectModals(content) {
  return content.projets.items.map((p) => renderModal(p, content.projets)).join('');
}
