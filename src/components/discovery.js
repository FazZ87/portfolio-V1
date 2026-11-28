/* =====================================================================
   DÉCOUVERTE — dashboard KPI, historique d'activités, apprentissages
   ---------------------------------------------------------------------
   - Dashboard : 4 compteurs (animés par interactions/kpi.js)
     + un graphique en barres dessiné en SVG (sans librairie).
   - Timeline verticale façon « historique CRM ».
   - Avant / après : B2C en face à face vs B2B à distance.
   ===================================================================== */
import { escapeHtml, richText } from '../utils.js';
import { renderSection, subTitle } from './section.js';

/* ---------- Dashboard ---------- */

function renderKpi(kpi) {
  return `
    <li class="kpi">
      <span class="kpi__value">
        <span data-count="${kpi.value}">${kpi.value}</span>${escapeHtml(kpi.suffix || '')}
      </span>
      <span class="kpi__label">${escapeHtml(kpi.label)}</span>
      ${kpi.trend ? `<span class="kpi__trend">${escapeHtml(kpi.trend)}</span>` : ''}
    </li>`;
}

/** Graphique en barres en SVG. */
function renderChart(chart) {
  const W = 600;
  const H = 220;
  const padTop = 28;
  const padBottom = 28;
  const max = Math.max(...chart.values, 1);
  const slot = W / chart.values.length;
  const barW = Math.min(30, slot * 0.56);
  const usable = H - padTop - padBottom;

  const bars = chart.values
    .map((v, i) => {
      const h = (v / max) * usable;
      const x = i * slot + (slot - barW) / 2;
      const y = H - padBottom - h;
      const isLast = i === chart.values.length - 1;
      return `
        <g class="chart__bar${isLast ? ' chart__bar--last' : ''}" style="--i: ${i}">
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="6"/>
          <text class="chart__value" x="${(x + barW / 2).toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle">${v}</text>
          <text class="chart__label" x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${escapeHtml(chart.labels[i] || '')}</text>
        </g>`;
    })
    .join('');

  // Texte lu par les lecteurs d'écran à la place du dessin
  const summary = `${chart.title} : ${chart.values
    .map((v, i) => `${chart.labels[i]} ${v}`)
    .join(', ')} ${chart.unit}.`;

  return `
    <figure class="chart">
      <figcaption class="chart__title">${escapeHtml(chart.title)}</figcaption>
      <svg class="chart__svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(summary)}">
        <line class="chart__axis" x1="0" y1="${H - padBottom}" x2="${W}" y2="${H - padBottom}"/>
        ${bars}
      </svg>
    </figure>`;
}

function renderDashboard(d) {
  return `
    <div class="dashboard grain reveal">
      <div class="dashboard__window">
        <div class="dashboard__bar">
          <p class="dashboard__title">${escapeHtml(d.title)}</p>
          <p class="dashboard__period"><span class="dot" aria-hidden="true"></span>${escapeHtml(d.period)}</p>
        </div>
        <ul class="dashboard__kpis" role="list" data-kpis>${d.kpis.map(renderKpi).join('')}</ul>
        ${renderChart(d.chart)}
      </div>
    </div>`;
}

/* ---------- Timeline ---------- */

function renderTimelineItem(item) {
  const metrics = item.metrics.map((m) => `<li class="chip">${escapeHtml(m)}</li>`).join('');
  return `
    <li class="timeline__item timeline__item--${item.status} reveal">
      <span class="timeline__dot" aria-hidden="true"></span>
      <article class="timeline__card">
        <div class="timeline__meta">
          <span class="timeline__date">${escapeHtml(item.date)}</span>
          <span class="timeline__stage timeline__stage--${item.status}">${escapeHtml(item.stage)}</span>
        </div>
        <h4 class="timeline__title">${escapeHtml(item.title)}</h4>
        <p class="timeline__place">${escapeHtml(item.place)}</p>
        <p class="timeline__text">${richText(item.text)}</p>
        <ul class="timeline__metrics" role="list">${metrics}</ul>
      </article>
    </li>`;
}

/* ---------- Avant / après ---------- */

function renderLessons(lessons) {
  const cols = lessons.columns
    .map(
      (col, i) => `
      <div class="lessons__col lessons__col--${i === 0 ? 'before' : 'after'} reveal">
        <p class="lessons__kicker">${escapeHtml(col.kicker)}</p>
        <h4 class="lessons__title">${escapeHtml(col.title)}</h4>
        <p class="lessons__where">${escapeHtml(col.where)}</p>
        <ol class="lessons__list">
          ${col.items.map((it) => `<li>${richText(it)}</li>`).join('')}
        </ol>
      </div>`,
    )
    .join('<span class="lessons__arrow" aria-hidden="true">→</span>');
  return `
    <div class="lessons">
      ${subTitle(lessons.title)}
      <div class="lessons__grid">${cols}</div>
    </div>`;
}

export function renderDiscovery(stage, index, content) {
  const d = content.decouverte;
  return renderSection(stage, index, content, {
    title: d.title,
    intro: d.intro,
    className: 'section--discovery',
    body: `
      ${renderDashboard(d.dashboard)}
      <div class="timeline">
        ${subTitle(d.timelineTitle)}
        <ol class="timeline__list">${d.timeline.map(renderTimelineItem).join('')}</ol>
      </div>
      ${renderLessons(d.lessons)}`,
  });
}
