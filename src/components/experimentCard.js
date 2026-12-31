import { escapeHtml } from '../utils/dom.js';

export function renderExperimentCard(experiment, progress = null) {
  const statusLabel = progress?.completed
    ? 'Completed'
    : progress?.started
      ? 'In Progress'
      : experiment.status;

  return `
    <article class="card experiment-card">
      <div class="experiment-card__meta">
        <span class="badge">${escapeHtml(experiment.category)} • ${escapeHtml(experiment.level)}</span>
        <span class="status-pill">${escapeHtml(statusLabel)}</span>
      </div>
      <h3>${escapeHtml(experiment.title)}</h3>
      <p class="muted">${escapeHtml(experiment.summary)}</p>
      <button type="button" class="btn btn--sm" data-route="experiment/${escapeHtml(experiment.id)}">
        Open Module
      </button>
    </article>
  `;
}
