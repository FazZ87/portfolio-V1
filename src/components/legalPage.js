/* =====================================================================
   PAGE MENTIONS LÉGALES — générée à partir de content.js → legal
   ===================================================================== */
import { escapeHtml } from '../utils.js';
import { renderFooter } from './footer.js';

export function renderLegalPage(content) {
  const { legal } = content;
  const sections = legal.sections
    .map((s) => `<section class="legal__section"><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.text)}</p></section>`)
    .join('');
  return `
    <main class="legal container" id="contenu">
      <a class="legal__back" href="./">${escapeHtml(legal.back)}</a>
      <h1 class="legal__title">${escapeHtml(legal.title)}</h1>
      ${sections}
    </main>
    ${renderFooter(content, { homeHref: "./" })}`;
}
