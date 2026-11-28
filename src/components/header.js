/* =====================================================================
   NAV — barre flottante en forme de pilule
   ---------------------------------------------------------------------
   À gauche : ta photo + ton nom (retour en haut)
   Au centre : les liens vers les sections (menu déroulant sur mobile)
   À droite : le bouton « Me contacter »
   Le lien de la section visible est mis en avant (interactions/nav.js).
   ===================================================================== */
import { escapeHtml } from '../utils.js';
import { icons } from './icons.js';

export function renderHeader(content) {
  const { nav, person } = content;
  const links = nav.links
    .map((l) => `<li><a class="nav__link" href="#${l.id}" data-nav-link="${l.id}">${escapeHtml(l.label)}</a></li>`)
    .join('');

  return `
  <header class="nav" data-nav>
    <div class="nav__bar">
      <a class="nav__brand" href="#accueil" aria-label="${escapeHtml(`${person.firstName} ${person.lastName} — ${nav.homeLabel}`)}">
        <img class="nav__photo" src="${escapeHtml(person.photo)}" alt="" width="36" height="36" decoding="async">
        <span class="nav__name">${escapeHtml(person.firstName)} ${escapeHtml(person.lastName)}</span>
      </a>

      <nav class="nav__menu" aria-label="${escapeHtml(nav.label)}" data-menu>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-links" data-menu-toggle>
          ${escapeHtml(nav.menuLabel)} ${icons.chevron}
        </button>
        <ul class="nav__links" id="nav-links">${links}</ul>
      </nav>

      <a class="btn btn--primary btn--small nav__cta" href="#contact">${escapeHtml(nav.cta)}</a>
    </div>
  </header>`;
}
