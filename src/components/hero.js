/* =====================================================================
   HERO — étape 1 : PROSPECTION
   ---------------------------------------------------------------------
   Contient : la notif « Nouveau lead détecté », le titre, les postes
   visés, les 2 boutons, les mini-chiffres et la carte de visite.
   ===================================================================== */
import { escapeHtml, richText, phoneHref, EXTERNAL } from '../utils.js';
import { icons } from './icons.js';
import { renderMascot } from './mascot.js';

/** Notification façon CRM (animée par interactions/leadNotification.js). */
function renderNotification(notification) {
  return `
    <div class="lead-notif" role="status" data-lead-notif>
      <span class="lead-notif__pulse" aria-hidden="true"></span>
      <div class="lead-notif__body">
        <p class="lead-notif__title">${escapeHtml(notification.title)}</p>
        <p class="lead-notif__meta">${escapeHtml(notification.meta)}</p>
        <p class="lead-notif__welcome" data-lead-welcome>${escapeHtml(notification.welcome)}</p>
      </div>
    </div>`;
}

/** Les postes visés, en pastilles. */
function renderTargets(hero) {
  const tags = hero.targets.map((t) => `<li class="tag">${escapeHtml(t)}</li>`).join('');
  return `
    <div class="hero__targets">
      <p class="hero__targets-label">${escapeHtml(hero.targetLabel)}</p>
      <ul class="hero__tags" role="list">${tags}</ul>
      <p class="hero__availability"><span class="hero__dot" aria-hidden="true"></span>${escapeHtml(hero.availability)}</p>
    </div>`;
}

/** Les mini-chiffres sous les boutons. */
function renderProofs(hero) {
  const items = hero.proofs
    .map(
      (p) => `
      <li class="hero__proof">
        <span class="hero__proof-value">${escapeHtml(p.value)}</span>
        <span class="hero__proof-text"><strong>${escapeHtml(p.unit)}</strong> ${escapeHtml(p.label)}</span>
      </li>`,
    )
    .join('');
  return `
    <div class="hero__proofs">
      <p class="hero__proofs-title">${escapeHtml(hero.proofTitle)}</p>
      <ul class="hero__proof-list" role="list">${items}</ul>
    </div>`;
}

/** Une ligne de coordonnées au verso de la carte. */
function contactRow(label, value, href, external = false) {
  if (!value) return '';
  const link = href
    ? `<a href="${escapeHtml(href)}" ${external ? EXTERNAL : ''}>${escapeHtml(value)}</a>`
    : `<span>${escapeHtml(value)}</span>`;
  return `<div class="bizcard__row"><dt>${escapeHtml(label)}</dt><dd>${link}</dd></div>`;
}

/** La carte de visite recto / verso (animée par interactions/flipCard.js). */
function renderBusinessCard(content) {
  const { person, links, hero } = content;
  const card = hero.card;
  return `
    <div class="bizcard" data-flipcard>
      <div class="bizcard__inner">
        <!-- RECTO -->
        <div class="bizcard__face bizcard__face--front" data-face="front">
          <img class="bizcard__photo" src="${escapeHtml(card.photo)}" alt="${escapeHtml(card.photoAlt)}"
            width="240" height="240" fetchpriority="high" decoding="async">
          <div class="bizcard__id">
            <span class="bizcard__badge">${escapeHtml(card.badge)}</span>
            <p class="bizcard__name">${escapeHtml(person.firstName)} <span>${escapeHtml(person.lastName)}</span></p>
            <p class="bizcard__job">${escapeHtml(person.jobTitle)}</p>
            <p class="bizcard__company">${escapeHtml(person.company)} · ${escapeHtml(person.contract)}</p>
          </div>
        </div>

        <!-- VERSO -->
        <div class="bizcard__face bizcard__face--back" data-face="back">
          <div class="bizcard__contact">
            <p class="bizcard__back-title">${escapeHtml(card.backTitle)}</p>
            <dl class="bizcard__list">
              ${contactRow(card.labels.email, links.email, `mailto:${links.email}`)}
              ${contactRow(card.labels.phone, links.phone, links.phone ? phoneHref(links.phone) : '')}
              ${contactRow(card.labels.linkedin, links.linkedinLabel, links.linkedin, true)}
              ${contactRow(card.labels.city, `${person.city}, ${person.region}`)}
            </dl>
          </div>
          <figure class="bizcard__qr">
            <img src="${escapeHtml(card.qr)}" alt="${escapeHtml(card.qrAlt)}" width="120" height="120" loading="lazy" decoding="async">
            <figcaption>${escapeHtml(card.qrCaption)}</figcaption>
          </figure>
        </div>
      </div>

      <button class="bizcard__flip btn btn--secondary btn--small" type="button" aria-pressed="false" data-flip-button
        data-label-front="${escapeHtml(card.flipLabel)}" data-label-back="${escapeHtml(card.flipBackLabel)}">
        ${icons.flip}<span data-flip-text>${escapeHtml(card.flipLabel)}</span>
      </button>
    </div>`;
}

export function renderHero(content) {
  const { hero, links } = content;
  return `
  <section class="hero" id="prospection" data-stage-section tabindex="-1" aria-labelledby="hero-title">
    <div class="hero__inner container">
      <div class="hero__text">
        ${renderNotification(hero.notification)}
        <p class="eyebrow">${escapeHtml(hero.eyebrow)}</p>
        <h1 class="hero__title" id="hero-title">${richText(hero.title)}</h1>
        <p class="hero__subtitle">${richText(hero.subtitle)}</p>
        ${renderTargets(hero)}
        <div class="hero__ctas">
          <a class="btn btn--primary" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
            ${icons.calendar}${escapeHtml(hero.ctaPrimary)}<span class="visually-hidden"> ${escapeHtml(hero.newTab)}</span>
          </a>
          <a class="btn btn--secondary" href="${escapeHtml(links.cv)}" download>
            ${icons.download}${escapeHtml(hero.ctaSecondary)}
          </a>
        </div>
        ${renderProofs(hero)}
      </div>

      <div class="hero__visual">
        <div class="hero__mascot" aria-hidden="true">
          ${renderMascot('hello')}
          <p class="hero__bubble">${escapeHtml(hero.card.hint)}</p>
        </div>
        ${renderBusinessCard(content)}
      </div>
    </div>
  </section>`;
}
