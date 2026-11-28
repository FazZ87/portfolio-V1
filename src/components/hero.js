/* =====================================================================
   HERO — étape 1 : PROSPECTION
   ---------------------------------------------------------------------
   Un grand bloc pastel avec :
   - la notif « Nouveau lead détecté »,
   - le titre, le sous-titre, les postes visés, les 2 boutons,
   - une fausse fenêtre CRM (vue pipeline) où le visiteur est le lead,
   - la carte de visite recto / verso posée par-dessus.
   Sous le bloc : les mini-chiffres.
   ===================================================================== */
import { escapeHtml, richText, phoneHref, EXTERNAL } from '../utils.js';
import { icons } from './icons.js';

/** Notification façon CRM (animée par interactions/leadNotification.js). */
function renderNotification(notification) {
  return `
    <p class="lead-notif" data-lead-notif>
      <span class="lead-notif__icon">${icons.bell}</span>
      <span class="lead-notif__title">${escapeHtml(notification.title)}</span>
      <span class="lead-notif__meta">${escapeHtml(notification.meta)}</span>
    </p>`;
}

/** Les postes visés, en pastilles. */
function renderTargets(hero) {
  const chips = hero.targets.map((t) => `<li class="chip">${escapeHtml(t)}</li>`).join('');
  return `
    <div class="hero__targets">
      <p class="hero__targets-label">${escapeHtml(hero.targetLabel)}</p>
      <ul class="hero__chips" role="list">${chips}</ul>
    </div>`;
}

/* ---------- Fausse fenêtre CRM (vue pipeline) ---------- */

/** Une carte « deal » dans une colonne. */
function crmCard(card, isYou = false) {
  if (isYou) {
    return `
      <div class="crm-card crm-card--you">
        <div class="crm-card__top">
          <span class="crm-card__avatar crm-card__avatar--you">?</span>
          <span class="crm-card__new">Nouveau</span>
        </div>
        <p class="crm-card__name">${escapeHtml(card.name)}</p>
        <p class="crm-card__meta">${escapeHtml(card.meta)}</p>
        <div class="crm-card__foot">
          <span class="crm-card__score">${escapeHtml(card.score)}</span>
          <span class="crm-card__value">${escapeHtml(card.value)}</span>
        </div>
      </div>`;
  }
  const initials = card.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return `
    <div class="crm-card">
      <div class="crm-card__top"><span class="crm-card__avatar">${escapeHtml(initials)}</span></div>
      <p class="crm-card__name">${escapeHtml(card.name)}</p>
      <p class="crm-card__meta">${escapeHtml(card.meta)}</p>
    </div>`;
}

/** Une colonne du pipeline. */
function crmColumn(stage, cards) {
  return `
    <div class="crm-col" data-crm-col="${stage.id}">
      <div class="crm-col__head">
        <span class="crm-col__label">${escapeHtml(stage.label)}</span>
        <span class="crm-col__proba">${stage.probability}%</span>
      </div>
      <div class="crm-col__cards">${cards}</div>
    </div>`;
}

function renderCrmWindow(content) {
  const { pipeline, hero } = content;
  const crm = hero.crm;

  const columns = pipeline
    .map((stage, i) => {
      const fakes = crm.fakeCards
        .filter((c) => c.column === stage.id)
        .map((c) => crmCard(c))
        .join('');
      const you = i === 0 ? crmCard(crm.youCard, true) : '';
      return crmColumn(stage, you + fakes);
    })
    .join('');

  return `
    <div class="crm-window" role="img" aria-label="${escapeHtml(crm.ariaLabel)}">
      <div class="crm-window__bar" aria-hidden="true">
        <span class="crm-window__dots"><span></span><span></span><span></span></span>
        <span class="crm-window__title">${escapeHtml(crm.windowTitle)}</span>
        <span class="crm-window__search">${icons.search}</span>
      </div>
      <div class="crm-window__board" aria-hidden="true">${columns}</div>
    </div>`;
}

/* ---------- Carte de visite ---------- */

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
          <img class="bizcard__photo" src="${escapeHtml(person.photo)}" alt="${escapeHtml(person.photoAlt)}"
            width="160" height="160" decoding="async">
          <div class="bizcard__id">
            <span class="bizcard__badge">${escapeHtml(card.badge)}</span>
            <p class="bizcard__name">${escapeHtml(person.firstName)} ${escapeHtml(person.lastName)}</p>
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
            </dl>
          </div>
          <figure class="bizcard__qr">
            <img src="${escapeHtml(card.qr)}" alt="${escapeHtml(card.qrAlt)}" width="96" height="96" loading="lazy" decoding="async">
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

/* ---------- Chiffres sous le bloc ---------- */
function renderProofs(hero) {
  const items = hero.proofs
    .map(
      (p) => `
      <li class="hero__proof">
        <span class="hero__proof-value">${escapeHtml(p.value)}</span>
        <span class="hero__proof-label">${escapeHtml(p.label)}</span>
      </li>`,
    )
    .join('');
  return `
    <div class="hero__proofs container">
      <p class="hero__proofs-title"><span class="dot" aria-hidden="true"></span>${escapeHtml(hero.proofsTitle)}</p>
      <ul class="hero__proof-list" role="list">${items}</ul>
      <p class="hero__availability">${escapeHtml(hero.availability)}</p>
    </div>`;
}

export function renderHero(content) {
  const { hero, links } = content;
  return `
  <section class="hero" id="prospection" data-stage-section tabindex="-1" aria-labelledby="hero-title">
    <div class="hero__panel grain">
      <div class="hero__copy">
        ${renderNotification(hero.notification)}
        <h1 class="hero__title" id="hero-title">${richText(hero.title)}</h1>
        <p class="hero__subtitle">${richText(hero.subtitle)}</p>
        ${renderTargets(hero)}
        <div class="hero__ctas">
          <a class="btn btn--primary" href="${escapeHtml(links.calendly)}" ${EXTERNAL}>
            ${icons.calendar}${escapeHtml(hero.ctaPrimary)}<span class="visually-hidden"> ${escapeHtml(content.header.newTab)}</span>
          </a>
          <a class="btn btn--secondary" href="${escapeHtml(links.cv)}" download>
            ${icons.download}${escapeHtml(hero.ctaSecondary)}
          </a>
        </div>
      </div>

      <div class="hero__stage">
        ${renderCrmWindow(content)}
        ${renderBusinessCard(content)}
      </div>
    </div>
    ${renderProofs(hero)}
  </section>`;
}
