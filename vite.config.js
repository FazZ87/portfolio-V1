/* =====================================================================
   VITE.CONFIG.JS — configuration de l'outil de build
   ---------------------------------------------------------------------
   Le petit plugin « portfolio-content » remplit le HTML à partir de
   src/content.js :
   - les {{site.title}}, {{site.description}}… dans le <head> ;
   - <!--app--> (accueil) et <!--legal--> (mentions légales) sont
     remplacés par les pages générées.
   Résultat : le site final est 100 % statique et le texte est déjà
   dans le HTML (bon pour Google et pour la vitesse).
   ===================================================================== */
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { content } from './src/content.js';
import { renderPage } from './src/render.js';
import { renderLegalPage } from './src/components/legalPage.js';
import { escapeHtml } from './src/utils.js';

/** Va chercher une valeur dans content.js à partir d'un chemin « site.title » */
function getValue(path) {
  return path.split('.').reduce((obj, key) => (obj ? obj[key] : undefined), content);
}

function portfolioContent() {
  return {
    name: 'portfolio-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, path) => escapeHtml(getValue(path) ?? ''))
          .replace('<!--app-->', () => renderPage(content))
          .replace('<!--legal-->', () => renderLegalPage(content));
      },
    },
  };
}

export default defineConfig({
  // './' = chemins relatifs : le site marche aussi dans un sous-dossier
  // (GitHub Pages : https://pseudo.github.io/nom-du-repo/)
  base: './',
  plugins: [portfolioContent()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        legal: resolve(import.meta.dirname, 'mentions-legales.html'),
      },
    },
  },
});
