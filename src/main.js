/* =====================================================================
   MAIN.JS — point d'entrée du site
   ---------------------------------------------------------------------
   1. charge la police et les styles,
   2. affiche la page (si elle n'a pas déjà été générée au build),
   3. branche les interactions.
   ===================================================================== */
import '@fontsource-variable/nunito/wght.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/sections.css';

import { content } from './content.js';
import { renderPage } from './render.js';
import { initPipeline } from './interactions/pipeline.js';
import { initLeadNotification } from './interactions/leadNotification.js';
import { initFlipCard } from './interactions/flipCard.js';
import { initReveal } from './interactions/reveal.js';

const app = document.getElementById('app');

// Secours : si la page est vide, on la génère ici
if (app && !app.querySelector('main')) {
  app.innerHTML = renderPage(content);
}

initPipeline(content);
initLeadNotification();
initFlipCard();
initReveal();
