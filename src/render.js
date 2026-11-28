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
import { renderQualification } from './components/qualification.js';
import { renderDiscovery } from './components/discovery.js';
import { renderDemo, renderProjectModals } from './components/demo.js';
import { renderObjections } from './components/objections.js';
import { renderClosing } from './components/closing.js';
import { renderFooter } from './components/footer.js';
import { renderAvatarChat } from './components/avatarChat.js';

// Une fonction de rendu par étape du pipeline (id → fonction)
const sectionRenderers = {
  qualification: renderQualification,
  decouverte: renderDiscovery,
  demo: renderDemo,
  objections: renderObjections,
  closing: renderClosing,
};

export function renderPage(content) {
  // Étapes 2 à 6 : elles sont reliées par le « fil du deal »
  const sections = content.pipeline
    .map((stage, index) => {
      const render = sectionRenderers[stage.id];
      return render ? render(stage, index, content) : '';
    })
    .join('');

  return `
    <a class="skip-link" href="#contenu">${escapeHtml(content.site.skipLink)}</a>
    ${renderHeader(content)}
    <main id="contenu" tabindex="-1">
      ${renderHero(content)}
      ${renderThread(sections, content.settings.pipelineUi)}
    </main>
    ${renderFooter(content)}
    ${renderProjectModals(content)}
    ${renderAvatarChat(content)}`;
}
