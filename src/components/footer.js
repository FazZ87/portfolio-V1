/* =====================================================================
   FOOTER — liens + phrase de fin
   ===================================================================== */
import { escapeHtml, richText, EXTERNAL } from '../utils.js';

export function renderFooter(content) {
  const { footer, links, site } = content;
  return `
  <footer class="footer">
    <div class="footer__panel">
      <p class="footer__phrase">${richText(footer.phrase)}</p>
      <nav class="footer__nav" aria-label="${escapeHtml(footer.linksTitle)}">
        <ul role="list">
          <li><a href="${escapeHtml(links.linkedin)}" ${EXTERNAL}>${escapeHtml(footer.links.linkedin)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span></a></li>
          <li><a href="mailto:${escapeHtml(links.email)}">${escapeHtml(footer.links.email)}</a></li>
          <li><a href="${escapeHtml(links.cv)}" download>${escapeHtml(footer.links.cv)}</a></li>
          <li><a href="mentions-legales.html">${escapeHtml(footer.links.legal)}</a></li>
        </ul>
      </nav>
      <div class="footer__bottom">
        <p>${escapeHtml(footer.copyright)}</p>
        <a href="#prospection">${escapeHtml(footer.backToTop)}</a>
      </div>
    </div>
  </footer>`;
}
