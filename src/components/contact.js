/* =====================================================================
   CONTACT — grand collage de papiers + email à copier + boutons
   → interactions/copyEmail.js
   ===================================================================== */
import { escapeHtml, richText, splitTitle, EXTERNAL } from '../utils.js';
import { paper, tape } from './collage.js';
import { icons } from './icons.js';

export function renderContact(content) {
  const { contact, links, site } = content;
  return `
  <section class="section section--contact" id="contact" data-section tabindex="-1" aria-labelledby="contact-title">
    <div class="contact">
      ${paper({ color: 'marigold', pattern: 'lines', className: 'contact__piece contact__piece--1', parallax: 0.1 })}
      ${paper({ color: 'mint', altEdge: true, className: 'contact__piece contact__piece--2', parallax: 0.18 })}
      ${paper({ color: 'white', pattern: 'grid', className: 'contact__piece contact__piece--3', parallax: 0.14 })}
      ${paper({ color: 'periwinkle', pattern: 'dots', altEdge: true, className: 'contact__piece contact__piece--4', parallax: 0.22 })}

      <div class="contact__card card" data-reveal="paper" style="--from-rotate: -4deg">
        ${tape('contact__tape')}
        <h2 class="contact__title split" id="contact-title" data-split>${splitTitle(contact.title)}</h2>
        <p class="contact__intro">${richText(contact.intro)}</p>

        <div class="contact__email" data-copy>
          <a class="contact__email-link" href="mailto:${escapeHtml(links.email)}">${escapeHtml(links.email)}</a>
          <button class="btn btn--light btn--small contact__copy" type="button" data-copy-button
            data-copy-text="${escapeHtml(links.email)}" data-label-done="${escapeHtml(contact.copiedLabel)}">
            ${icons.copy}<span data-copy-label>${escapeHtml(contact.copyLabel)}</span>
          </button>
          <p class="visually-hidden" role="status" data-copy-status></p>
        </div>

        <div class="contact__ctas">
          <a class="btn btn--primary" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>${icons.calendar}${escapeHtml(contact.calendly)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span></a>
          <a class="btn btn--ghost" href="${escapeHtml(links.linkedin)}" ${EXTERNAL}>${icons.linkedin}${escapeHtml(contact.linkedin)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span></a>
          <a class="btn btn--ghost" href="${escapeHtml(links.cv)}" download>${icons.download}${escapeHtml(contact.cv)}</a>
        </div>
      </div>
    </div>
  </section>`;
}
