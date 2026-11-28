/* =====================================================================
   QUALIFICATION — « Fiche lead : Alex »
   ---------------------------------------------------------------------
   À gauche : une fiche CRM (champs, score, prochaine action).
   À droite : qui je suis + mes compétences en tags.
   ===================================================================== */
import { escapeHtml, richText, EXTERNAL } from '../utils.js';
import { renderSection } from './section.js';
import { icons } from './icons.js';

function renderRecord(content) {
  const { person, links, qualification, site } = content;
  const r = qualification.record;
  const percent = Math.round((r.score.value / r.score.max) * 100);

  const fields = r.fields
    .map((f) => `<div class="record__field"><dt>${escapeHtml(f.label)}</dt><dd>${escapeHtml(f.value)}</dd></div>`)
    .join('');

  return `
    <article class="record reveal" aria-labelledby="record-name">
      <header class="record__head">
        <img class="record__photo" src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.photoAlt)}"
          width="56" height="56" loading="lazy" decoding="async">
        <div class="record__id">
          <p class="record__name" id="record-name">${escapeHtml(person.firstName)} ${escapeHtml(person.lastName)}</p>
          <p class="record__source">${escapeHtml(r.source)}</p>
        </div>
        <span class="record__updated"><span class="dot" aria-hidden="true"></span>${escapeHtml(r.updated)}</span>
      </header>

      <dl class="record__fields">${fields}</dl>

      <div class="record__score">
        <div class="record__score-top">
          <span class="record__label">${escapeHtml(r.score.label)}</span>
          <span class="record__score-tag">${escapeHtml(r.score.tag)}</span>
          <strong class="record__score-value">${r.score.value}<span>/${r.score.max}</span></strong>
        </div>
        <div class="record__bar" aria-hidden="true"><span style="--value: ${percent / 100}"></span></div>
      </div>

      <div class="record__next">
        <div>
          <span class="record__label">${escapeHtml(r.nextAction.label)}</span>
          <p class="record__next-value">${escapeHtml(r.nextAction.value)}</p>
        </div>
        <a class="btn btn--primary btn--small" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
          ${icons.calendar}${escapeHtml(r.nextAction.cta)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span>
        </a>
      </div>
    </article>`;
}

function renderAbout(q) {
  const paragraphs = q.about.map((p) => `<p>${richText(p)}</p>`).join('');
  const tags = q.tags.map((t) => `<li class="chip">${escapeHtml(t)}</li>`).join('');
  return `
    <div class="qualif__about reveal">
      <h3 class="qualif__about-title">${richText(q.aboutTitle)}</h3>
      <div class="qualif__text">${paragraphs}</div>
      <p class="qualif__tags-label">${escapeHtml(q.tagsLabel)}</p>
      <ul class="qualif__tags" role="list">${tags}</ul>
    </div>`;
}

export function renderQualification(stage, index, content) {
  const q = content.qualification;
  return renderSection(stage, index, content, {
    title: q.title,
    intro: q.intro,
    className: 'section--qualification',
    body: `<div class="qualif">${renderRecord(content)}${renderAbout(q)}</div>`,
  });
}
