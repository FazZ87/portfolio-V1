/* =====================================================================
   RENDER.JS — assemble toute la page à partir de content.js
   ---------------------------------------------------------------------
   Utilisée 2 fois :
   1. au build (vite.config.js) → le HTML final contient déjà tout le
      texte : meilleur pour Google et plus rapide à afficher ;
   2. dans le navigateur, en secours, si la page arrive vide.
   Pour changer l'ordre des sections : change l'ordre des lignes
   dans <main> ci-dessous.
   ===================================================================== */
import { escapeHtml } from './utils.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderAbout } from './components/about.js';
import { renderParcours, renderFormation } from './components/parcours.js';
import { renderStats } from './components/stats.js';
import { renderProjects, renderProjectModals } from './components/projects.js';
import { renderExpertises } from './components/expertises.js';
import { renderFaq } from './components/faq.js';
import { renderContact } from './components/contact.js';
import { renderFooter } from './components/footer.js';
import { renderAvatarChat } from './components/avatarChat.js';
import { renderIntro } from './components/intro.js';

export function renderPage(content) {
  return `
    ${renderIntro(content)}
    <a class="skip-link" href="#contenu">${escapeHtml(content.site.skipLink)}</a>
    ${renderHeader(content)}
    <main id="contenu" tabindex="-1">
      ${renderHero(content)}
      ${renderAbout(content)}
      ${renderParcours(content)}
      ${renderFormation(content)}
      ${renderStats(content)}
      ${renderProjects(content)}
      ${renderExpertises(content)}
      ${renderFaq(content)}
      ${renderContact(content)}
    </main>
    ${renderFooter(content)}
    ${renderProjectModals(content)}
    ${renderAvatarChat(content)}`;
}
