/* =====================================================================
   HERO — l'accueil
   ---------------------------------------------------------------------
   Un grand ciel pastel avec des nuages, un titre dont le dernier mot
   change tout seul, les 2 boutons, ton avatar en autocollant qui dit
   bonjour, et un collage de papiers déchirés en bas qui bougent au
   scroll (parallaxe).
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { icons } from './icons.js';
import { paper, tape } from './collage.js';
import { renderAvatar } from './avatar.js';

/** Le titre : début fixe + mot qui tourne (lu en entier par les lecteurs d'écran). */
function renderTitle(hero) {
  const words = hero.rotatingWords;
  const spoken = `${hero.titleStart} ${words.join(', ')}.`;
  const list = words
    .map((w, i) => `<span class="rotator__word${i === 0 ? ' is-active' : ''}">${escapeHtml(w)}</span>`)
    .join('');
  return `
    <h1 class="hero__title" id="hero-title">
      <span class="visually-hidden">${escapeHtml(spoken)}</span>
      <span aria-hidden="true">
        <span class="hero__title-start">${escapeHtml(hero.titleStart)}</span>
        <span class="rotator" data-rotator><span class="rotator__track">${list}</span><span class="rotator__dot">.</span></span>
      </span>
    </h1>`;
}

/** Le collage de papiers en bas du hero. */
function renderCollage() {
  return `
    <div class="hero__collage" aria-hidden="true">
      ${paper({ color: 'mint', pattern: 'grid', className: 'hero__piece hero__piece--1', parallax: 0.12 })}
      ${paper({ color: 'white', pattern: 'dots', altEdge: true, className: 'hero__piece hero__piece--2', parallax: 0.2 })}
      ${paper({ color: 'marigold', pattern: 'lines', className: 'hero__piece hero__piece--3', parallax: 0.16 })}
      ${paper({ color: 'periwinkle', altEdge: true, className: 'hero__piece hero__piece--4', parallax: 0.24 })}
      ${paper({ color: 'canvas', torn: 'top', className: 'hero__tear' })}
    </div>`;
}

export function renderHero(content) {
  const { hero, links } = content;
  return `
  <section class="hero" id="accueil" data-section tabindex="-1" aria-labelledby="hero-title">
    <div class="hero__sky">
      <span class="hero__cloud hero__cloud--1" data-parallax="-0.15" aria-hidden="true"></span>
      <span class="hero__cloud hero__cloud--2" data-parallax="-0.08" aria-hidden="true"></span>
      <span class="hero__cloud hero__cloud--3" data-parallax="-0.2" aria-hidden="true"></span>

      <div class="hero__content container">
        <p class="hero__eyebrow eyebrow" data-reveal style="--i: 0">${escapeHtml(hero.eyebrow)}</p>
        ${renderTitle(hero)}
        <p class="hero__subtitle" data-reveal style="--i: 4">${richText(hero.subtitle)}</p>
        <div class="hero__ctas" data-reveal style="--i: 6">
          <a class="btn btn--primary" href="#contact">${escapeHtml(hero.ctaPrimary)} ${icons.arrow}</a>
          <a class="btn btn--ghost" href="${escapeHtml(links.cv)}" download>${icons.download}${escapeHtml(hero.ctaSecondary)}</a>
        </div>
        <p class="hero__availability" data-reveal style="--i: 8"><span class="dot" aria-hidden="true"></span>${escapeHtml(hero.availability)}</p>
      </div>

      <div class="hero__avatar" data-hero-avatar>
        <p class="hero__bubble" data-hero-bubble>${escapeHtml(hero.bubble)}${tape('hero__bubble-tape', 'periwinkle')}</p>
        <div class="hero__sticker">${renderAvatar('none', 'hero')}</div>
      </div>

      ${renderCollage()}
    </div>
  </section>`;
}
