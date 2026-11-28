/* =====================================================================
   DÉMO — projets, mail annoté, simulateur d'objections, flux IA
   ---------------------------------------------------------------------
   - 3 cartes projet ; chacune ouvre une fenêtre de détail (<dialog>)
     → interactions/modal.js
   - Le faux mail de prospection avec des pastilles numérotées
     → interactions/annotatedMail.js
   - Le simulateur d'objections (effet machine à écrire)
     → interactions/simulator.js
   - Le flux « prospection boostée à l'IA » (statique)
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection, subTitle } from './section.js';
import { icons } from './icons.js';

/* ---------- Projets ---------- */

function renderProjectCard(p, demo) {
  return `
    <li class="project project--${p.color} reveal">
      <div class="project__visual grain">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt)}" width="480" height="300" loading="lazy" decoding="async">
        <span class="status status--${p.status}">${escapeHtml(p.statusLabel)}</span>
      </div>
      <div class="project__body">
        <p class="project__kicker">${escapeHtml(p.kicker)}</p>
        <h3 class="project__title">${escapeHtml(p.title)}</h3>
        <p class="project__summary">${richText(p.summary)}</p>
        <button class="project__open" type="button" aria-haspopup="dialog" data-modal-open="modal-${p.id}">
          ${escapeHtml(demo.openLabel)}<span class="visually-hidden"> : ${escapeHtml(p.title)}</span>
          <span class="project__arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </li>`;
}

function renderProjectModal(p, demo) {
  const h = demo.modalHeadings;
  const d = p.details;
  const list = (items) => `<ul class="modal__list">${items.map((i) => `<li>${richText(i)}</li>`).join('')}</ul>`;
  const chips = (items, cls = '') => `<ul class="modal__chips" role="list">${items.map((i) => `<li class="chip ${cls}">${escapeHtml(i)}</li>`).join('')}</ul>`;
  const mailLink =
    p.id === 'itopo'
      ? `<a class="modal__jump" href="#mail" data-modal-close>${escapeHtml(demo.mail.title.replace(/\*/g, ''))} ↓</a>`
      : '';

  return `
    <dialog class="modal" id="modal-${p.id}" aria-labelledby="modal-${p.id}-title">
      <div class="modal__inner">
        <header class="modal__head modal__head--${p.color} grain">
          <span class="status status--${p.status}">${escapeHtml(p.statusLabel)}</span>
          <p class="modal__kicker">${escapeHtml(p.kicker)}</p>
          <h3 class="modal__title" id="modal-${p.id}-title">${escapeHtml(p.title)}</h3>
          <button class="modal__close" type="button" data-modal-close aria-label="${escapeHtml(demo.closeLabel)}">${icons.close}</button>
        </header>
        <div class="modal__content">
          <section><h4>${escapeHtml(h.context)}</h4><p>${richText(d.context)}</p></section>
          <section><h4>${escapeHtml(h.role)}</h4><p>${richText(d.role)}</p></section>
          <section><h4>${escapeHtml(h.actions)}</h4>${list(d.actions)}</section>
          <section><h4>${escapeHtml(h.results)}</h4>${chips(d.results, 'chip--result')}</section>
          <section><h4>${escapeHtml(h.tools)}</h4>${chips(d.tools)}</section>
          ${mailLink}
        </div>
      </div>
    </dialog>`;
}

/* ---------- Mail annoté ---------- */

function hotspot(part, index, mail) {
  return `
    <span class="hotspot">
      <button class="hotspot__btn" type="button" aria-expanded="false" aria-controls="note-${part.id}" data-hotspot>
        <span aria-hidden="true">${index + 1}</span>
        <span class="visually-hidden">${escapeHtml(mail.noteLabel)} ${index + 1}</span>
      </button>
      <span class="hotspot__note" id="note-${part.id}" role="note" hidden>
        <strong>${index + 1}. ${escapeHtml(part.label)}</strong> ${escapeHtml(part.note)}
      </span>
    </span>`;
}

function renderMail(mail) {
  const subject = mail.parts.find((p) => p.zone === 'subject');
  const bodyParts = mail.parts.filter((p) => p.zone === 'body');
  const indexOf = (part) => mail.parts.indexOf(part);

  return `
    <div class="mail" id="mail" tabindex="-1">
      <div class="mail__intro reveal">
        ${subTitle(mail.title)}
        <p class="mail__lead">${richText(mail.intro)}</p>
      </div>
      <div class="mail__window reveal">
        <div class="mail__bar" aria-hidden="true">
          <span class="crm-window__dots"><span></span><span></span><span></span></span>
          <span class="mail__window-title">${escapeHtml(mail.windowTitle)}</span>
        </div>
        <dl class="mail__headers">
          <div class="mail__header"><dt>${escapeHtml(mail.labels.from)}</dt><dd>${escapeHtml(mail.from)}</dd></div>
          <div class="mail__header"><dt>${escapeHtml(mail.labels.to)}</dt><dd>${escapeHtml(mail.to)}</dd></div>
          <div class="mail__header mail__header--subject">
            <dt>${escapeHtml(mail.labels.subject)}</dt>
            <dd><span class="mail__line">${escapeHtml(subject.text)}</span>${hotspot(subject, indexOf(subject), mail)}</dd>
          </div>
        </dl>
        <div class="mail__body">
          ${bodyParts
            .map((p) => `<p class="mail__para"><span class="mail__line">${escapeHtml(p.text)}</span>${hotspot(p, indexOf(p), mail)}</p>`)
            .join('')}
          <p class="mail__signature">${escapeHtml(mail.signature)}</p>
        </div>
      </div>
    </div>`;
}

/* ---------- Simulateur d'objections ---------- */

function renderSimulator(sim) {
  const buttons = sim.objections
    .map(
      (o, i) => `
      <button class="sim__choice" type="button" aria-pressed="false" data-sim-choice="${i}">${escapeHtml(o.label)}</button>`,
    )
    .join('');
  return `
    <div class="sim reveal" data-simulator>
      <div class="sim__head">
        ${subTitle(sim.title)}
        <p class="sim__lead">${richText(sim.intro)}</p>
      </div>
      <div class="sim__choices" role="group" aria-label="${escapeHtml(sim.groupLabel)}">${buttons}</div>
      <div class="sim__screen">
        <p class="sim__placeholder" data-sim-placeholder>${escapeHtml(sim.placeholder)}</p>
        <div class="sim__exchange" data-sim-exchange hidden>
          <p class="sim__bubble sim__bubble--prospect">
            <span class="sim__who">${escapeHtml(sim.youLabel)}</span>
            <span data-sim-question></span>
          </p>
          <p class="sim__bubble sim__bubble--me">
            <span class="sim__who">${escapeHtml(sim.meLabel)}</span>
            <span class="sim__typed" data-sim-typed aria-hidden="true"></span>
            <span class="visually-hidden" data-sim-full aria-live="polite"></span>
          </p>
          <p class="sim__technique" data-sim-technique hidden>
            <span>${escapeHtml(sim.techniqueLabel)}</span> <strong data-sim-technique-text></strong>
          </p>
        </div>
      </div>
    </div>`;
}

/* ---------- Flux IA ---------- */

function renderAiFlow(ai) {
  const steps = ai.steps
    .map(
      (s, i) => `
      <li class="ai__step reveal" style="--i: ${i}">
        <span class="ai__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <h4 class="ai__title">${escapeHtml(s.title)}</h4>
        <p class="ai__text">${richText(s.text)}</p>
      </li>`,
    )
    .join('');
  return `
    <div class="ai">
      ${subTitle(ai.title)}
      <p class="ai__lead reveal">${richText(ai.intro)}</p>
      <ol class="ai__steps">${steps}</ol>
      <figure class="ai__example grain reveal">
        <figcaption class="ai__example-label">✨ ${escapeHtml(ai.exampleLabel)}</figcaption>
        <div class="ai__message">
          <p class="ai__message-meta">${escapeHtml(ai.exampleMeta)}</p>
          <p class="ai__message-text">${richText(ai.example)}</p>
        </div>
        <p class="ai__disclaimer">${richText(ai.disclaimer)}</p>
      </figure>
    </div>`;
}

export function renderDemo(stage, index, content) {
  const demo = content.demo;
  return renderSection(stage, index, content, {
    title: demo.title,
    intro: demo.intro,
    className: 'section--demo',
    body: `
      <ul class="projects" role="list">${demo.projects.map((p) => renderProjectCard(p, demo)).join('')}</ul>
      ${renderMail(demo.mail)}
      ${renderSimulator(demo.simulator)}
      ${renderAiFlow(demo.ai)}`,
  });
}

/** Les fenêtres de détail des projets (placées à la fin de la page). */
export function renderProjectModals(content) {
  return content.demo.projects.map((p) => renderProjectModal(p, content.demo)).join('');
}
