/* =====================================================================
   CLOSING — « Alors, on signe ? »
   ---------------------------------------------------------------------
   À gauche : le gros bouton Calendly + email, LinkedIn, CV.
   À droite : le faux bon de commande avec le bouton « Signer ».
   Au clic : tampon « DEAL WON 🎉 » + confettis, puis les boutons
   pour réserver le créneau ou écrire un mail.
   → interactions/signature.js
   ===================================================================== */
import { escapeHtml, richText, EXTERNAL } from '../utils.js';
import { renderSection } from './section.js';
import { icons } from './icons.js';

function mailtoHref(links, order) {
  const params = new URLSearchParams({ subject: order.mailSubject, body: order.mailBody });
  // URLSearchParams encode les espaces en « + » : on les remplace pour les clients mail
  return `mailto:${links.email}?${params.toString().replace(/\+/g, '%20')}`;
}

function renderContact(content) {
  const { closing, links, site } = content;
  return `
    <div class="closing__contact reveal">
      <a class="btn btn--primary btn--large" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
        ${icons.calendar}${escapeHtml(closing.ctaCalendly)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span>
      </a>
      <p class="closing__or">${escapeHtml(closing.contactsTitle)}</p>
      <ul class="closing__links" role="list">
        <li><a class="closing__link" href="mailto:${escapeHtml(links.email)}">${icons.mail}<span><small>${escapeHtml(closing.contacts.email)}</small>${escapeHtml(links.email)}</span></a></li>
        <li><a class="closing__link" href="${escapeHtml(links.linkedin)}" ${EXTERNAL}>${icons.linkedin}<span><small>${escapeHtml(closing.contacts.linkedin)}</small>${escapeHtml(links.linkedinLabel)}</span><span class="visually-hidden"> ${escapeHtml(site.newTab)}</span></a></li>
        <li><a class="closing__link" href="${escapeHtml(links.cv)}" download>${icons.download}<span><small>${escapeHtml(closing.contacts.cv)}</small>cv-alex.pdf</span></a></li>
      </ul>
    </div>`;
}

function renderOrder(content) {
  const { closing, links, site } = content;
  const o = closing.order;
  const lines = o.lines
    .map((l) => `<div class="order__line"><dt>${escapeHtml(l.label)}</dt><dd>${escapeHtml(l.value)}</dd></div>`)
    .join('');

  return `
    <div class="order reveal" data-order>
      <div class="order__paper">
        <div class="order__head">
          <p class="order__title">${escapeHtml(o.title)}</p>
          <p class="order__ref">${escapeHtml(o.ref)}<br>${escapeHtml(o.date)}</p>
        </div>
        <dl class="order__lines">${lines}</dl>
        <p class="order__terms">${richText(o.terms)}</p>

        <div class="order__sign">
          <div class="order__signature-line" aria-hidden="true">
            <svg class="order__scribble" viewBox="0 0 220 60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 42 C 20 10, 32 10, 30 34 S 46 52, 58 26 S 70 8, 76 34 S 96 50, 104 30 C 110 16, 120 20, 118 36 S 140 46, 150 28 S 176 18, 212 30"/>
            </svg>
          </div>
          <button class="btn btn--primary order__btn" type="button" data-sign>${icons.pen}${escapeHtml(o.signLabel)}</button>
          <p class="order__hint">${escapeHtml(o.signHint)}</p>
        </div>

        <p class="order__stamp" aria-hidden="true">${escapeHtml(o.stamp)}</p>
      </div>

      <div class="order__after" data-order-after hidden tabindex="-1">
        <p class="order__after-title">${escapeHtml(o.after.title)}</p>
        <p class="order__after-text">${escapeHtml(o.after.text)}</p>
        <div class="order__after-ctas">
          <a class="btn btn--primary" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
            ${icons.calendar}${escapeHtml(o.after.calendly)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span>
          </a>
          <a class="btn btn--secondary" href="${escapeHtml(mailtoHref(links, o))}">${icons.mail}${escapeHtml(o.after.mail)}</a>
        </div>
      </div>
      <canvas class="order__confetti" data-confetti aria-hidden="true"></canvas>
    </div>`;
}

export function renderClosing(stage, index, content) {
  const c = content.closing;
  return renderSection(stage, index, content, {
    title: c.title,
    intro: c.subtitle,
    className: 'section--closing',
    body: `<div class="closing grain">${renderContact(content)}${renderOrder(content)}</div>`,
  });
}
