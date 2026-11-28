/* =====================================================================
   MAIN.JS — point d'entrée du site
   ---------------------------------------------------------------------
   1. charge les polices et les styles,
   2. affiche la page (si elle n'a pas déjà été générée au build),
   3. branche les interactions.
   ===================================================================== */
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/inter/wght.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/sections.css';

import { content } from './content.js';
import { renderPage } from './render.js';
import { initPipeline } from './interactions/pipeline.js';
import { initThread } from './interactions/thread.js';
import { initAvatarChat } from './interactions/avatarChat.js';
import { initLeadNotification } from './interactions/leadNotification.js';
import { initFlipCard } from './interactions/flipCard.js';
import { initReveal } from './interactions/reveal.js';
import { initKpi } from './interactions/kpi.js';
import { initModals } from './interactions/modal.js';
import { initAnnotatedMail } from './interactions/annotatedMail.js';
import { initSimulator } from './interactions/simulator.js';
import { initSignature } from './interactions/signature.js';

const app = document.getElementById('app');

// Secours : si la page est vide, on la génère ici
if (app && !app.querySelector('main')) {
  app.innerHTML = renderPage(content);
}

// L'avatar écoute le pipeline : on le branche en premier
initAvatarChat(content);
initPipeline(content);
initThread(); // ne fait rien si pipelineUi vaut false
initLeadNotification();
initFlipCard();
initReveal();
initKpi();
initModals();
initAnnotatedMail();
initSimulator(content);
initSignature(content);
