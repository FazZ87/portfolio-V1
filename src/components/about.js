/* =====================================================================
   À PROPOS — photo façon polaroid scotchée + présentation + infos clés
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection } from './section.js';
import { paper, tape } from './collage.js';

export function renderAbout(content) {
  const { about, person } = content;
  const paragraphs = about.paragraphs
    .map((p, i) => `<p data-reveal style="--i: ${i + 1}">${richText(p)}</p>`)
    .join('');
  const colors = ['marigold', 'mint', 'periwinkle', 'marigold'];
  const facts = about.facts
    .map(
      (f, i) => `
      <li class="note note--${colors[i % colors.length]}" data-reveal="paper" style="--i: ${i + 4}; --from-rotate: ${i % 2 ? 6 : -6}deg; rotate: ${[-2, 1.5, -1, 2.5][i % 4]}deg">
        <span class="note__label">${escapeHtml(f.label)}</span>
        <span class="note__value">${escapeHtml(f.value)}</span>
      </li>`,
    )
    .join('');

  return renderSection({
    id: 'apropos',
    title: about.title,
    className: 'section--about',
    body: `
      <div class="about">
        <figure class="about__photo" data-reveal="paper" style="--from-rotate: -10deg">
          ${paper({ color: 'mint', pattern: 'grid', className: 'about__paper', parallax: 0.08 })}
          <div class="polaroid">
            ${tape('polaroid__tape')}
            <img src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.photoAlt)}" width="480" height="560" loading="lazy" decoding="async">
            <figcaption>${escapeHtml(about.photoCaption)}</figcaption>
          </div>
        </figure>
        <div class="about__text">
          <div class="about__paragraphs">${paragraphs}</div>
          <ul class="about__facts" role="list">${facts}</ul>
        </div>
      </div>`,
  });
}
