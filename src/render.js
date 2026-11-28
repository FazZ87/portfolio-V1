/* =====================================================================
   RENDER.JS — assemble toute la page à partir de content.js
   ---------------------------------------------------------------------
   Cette fonction est utilisée 2 fois :
   1. au moment du build (vite.config.js) → le HTML final contient déjà
      tout le texte : meilleur pour Google et plus rapide à afficher ;
   2. dans le navigateur, en secours, si la page arrive vide.
   ===================================================================== */
import { escapeHtml } from './utils.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderUpcomingSection } from './components/upcomingSection.js';

export function renderPage(content) {
  const otherStages = content.pipeline
    .map((stage, index) => ({ stage, index }))
    .filter(({ stage }) => stage.id !== 'prospection');

  return `
    <a class="skip-link" href="#contenu">${escapeHtml(content.site.skipLink)}</a>
    ${renderHeader(content)}
    <main id="contenu" tabindex="-1">
      ${renderHero(content)}
      ${otherStages.map(({ stage, index }) => renderUpcomingSection(stage, index, content)).join('')}
    </main>`;
}
