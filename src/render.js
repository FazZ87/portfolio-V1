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
import { renderThread } from './components/stageMarker.js';
import { renderAvatarChat } from './components/avatarChat.js';
import { renderUpcomingSection } from './components/upcomingSection.js';

export function renderPage(content) {
  // Étapes 2 à 6 : elles sont reliées par le « fil du deal »
  const stagesAfterHero = content.pipeline
    .map((stage, index) => ({ stage, index }))
    .filter(({ index }) => index > 0);

  const sections = stagesAfterHero
    .map(({ stage, index }) => renderUpcomingSection(stage, index, content))
    .join('');

  return `
    <a class="skip-link" href="#contenu">${escapeHtml(content.site.skipLink)}</a>
    ${renderHeader(content)}
    <main id="contenu" tabindex="-1">
      ${renderHero(content)}
      ${renderThread(sections)}
    </main>
    ${renderAvatarChat(content)}`;
}
