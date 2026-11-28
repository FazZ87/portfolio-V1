/* =====================================================================
   FOOTER — liens + petit mot de fin (réutilisé sur les mentions légales)
   ===================================================================== */
import { escapeHtml, EXTERNAL } from '../utils.js';

export function renderFooter(content, { homeHref = '' } = {}) {
  const { footer, links, site } = content;
  return `
  <footer class="footer">
    <div class="footer__inner container">
      <p class="footer__thanks">${escapeHtml(footer.thanks)}</p>
      <nav aria-label="${escapeHtml(footer.linksTitle)}">
        <ul class="footer__links" role="list">
          <li><a href="${escapeHtml(links.linkedin)}" ${EXTERNAL}>${escapeHtml(footer.links.linkedin)}<span class="visually-hidden"> ${escapeHtml(site.newTab)}</span></a></li>
          <li><a href="mailto:${escapeHtml(links.email)}">${escapeHtml(footer.links.email)}</a></li>
          <li><a href="${escapeHtml(links.cv)}" download>${escapeHtml(footer.links.cv)}</a></li>
          <li><a href="mentions-legales.html">${escapeHtml(footer.links.legal)}</a></li>
        </ul>
      </nav>
      <div class="footer__bottom">
        <p>${escapeHtml(footer.copyright)} · ${escapeHtml(footer.madeWith)}</p>
        <a href="${homeHref}#accueil">${escapeHtml(footer.backToTop)}</a>
      </div>
    </div>
  </footer>`;
}
