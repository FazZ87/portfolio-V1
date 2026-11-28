/* =====================================================================
   MAIN.JS — point d'entrée du site
   ---------------------------------------------------------------------
   1. charge les polices et les styles,
   2. affiche la page (si elle n'a pas déjà été générée au build),
   3. branche les interactions.
   ===================================================================== */
import '@fontsource-variable/source-serif-4/opsz.css';
import '@fontsource-variable/source-serif-4/opsz-italic.css';
import '@fontsource-variable/inter/wght.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/sections.css';

import { content } from './content.js';
import { renderPage } from './render.js';
import { initNav } from './interactions/nav.js';
import { initReveal } from './interactions/reveal.js';
import { initParallax } from './interactions/parallax.js';
import { initDrawPath } from './interactions/drawPath.js';
import { initCounters } from './interactions/counters.js';
import { initRotator } from './interactions/rotator.js';
import { initModals } from './interactions/modal.js';
import { initCopyEmail } from './interactions/copyEmail.js';
import { initAvatarChat } from './interactions/avatarChat.js';
import { initIntro } from './interactions/intro.js';

const app = document.getElementById('app');

// Secours : si la page est vide, on la génère ici
if (app && !app.querySelector('main')) {
  app.innerHTML = renderPage(content);
}

// L'avatar écoute la nav : on le branche en premier
initAvatarChat(content);
initNav();
initReveal();
initParallax();
initDrawPath();
initCounters();
initRotator();
initModals();
initCopyEmail(content);

// En dernier : l'animation d'ouverture (révèle l'accueil quand elle se termine)
initIntro(content);
