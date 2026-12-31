import { escapeHtml } from '../utils/dom.js';
import { getCategoryAccent, getCategoryIcon, icon } from '../utils/icons.js';

export function renderExperimentCard(experiment, progress = null) {
  const statusLabel = progress?.completed
    ? 'Completed'
    : progress?.started
      ? 'In Progress'
      : experiment.status;

  const accentClass = getCategoryAccent(experiment.category);
  const bubbleModifier =
    accentClass === 'accent-purple'
      ? 'icon-bubble--purple'
      : accentClass === 'accent-indigo'
        ? 'icon-bubble--indigo'
        : accentClass === 'accent-violet'
          ? 'icon-bubble--violet'
          : '';

  return `
    <article class="card experiment-card ${accentClass}">
      <div class="experiment-card__head">
        <span class="icon-bubble ${bubbleModifier}">${icon(getCategoryIcon(experiment.category))}</span>
        <span class="status-pill">${escapeHtml(statusLabel)}</span>
      </div>
      <div class="experiment-card__meta">
        <span class="badge">${escapeHtml(experiment.category)}</span>
        <span class="badge badge--purple">${escapeHtml(experiment.level)}</span>
      </div>
      <h3>${escapeHtml(experiment.title)}</h3>
      <p class="muted">${escapeHtml(experiment.summary)}</p>
      <button type="button" class="btn btn--sm" data-route="experiment/${escapeHtml(experiment.id)}">
        Start Experiment ${icon('arrowRight')}
      </button>
    </article>
  `;
}
