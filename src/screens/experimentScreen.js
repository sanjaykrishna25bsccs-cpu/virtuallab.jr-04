import { getExperimentById } from '../experiments/index.js';
import { escapeHtml } from '../utils/dom.js';

export function renderExperimentScreen(experimentId) {
  const experiment = getExperimentById(experimentId);

  if (!experiment) {
    return `
      <section class="card">
        <h2>Experiment Not Found</h2>
        <p class="muted">We could not find the requested lab module.</p>
        <button type="button" class="btn btn--sm" data-route="labs">Back to Labs</button>
      </section>
    `;
  }

  return `
    <div class="screen-toolbar">
      <button type="button" class="btn btn--ghost btn--sm" data-route="labs">← Back to Labs</button>
    </div>

    <section class="hero-card">
      <span class="badge">${escapeHtml(experiment.category)} • ${escapeHtml(experiment.level)}</span>
      <h2>${escapeHtml(experiment.title)}</h2>
      <p class="muted">${escapeHtml(experiment.objective)}</p>
    </section>

    <article class="card">
      <h3>Guided Steps</h3>
      <ol class="step-list">
        ${experiment.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
      </ol>
      <div class="action-row">
        <button type="button" class="btn btn--sm" data-action="mark-complete" data-experiment-id="${escapeHtml(experiment.id)}">
          Mark as Completed
        </button>
      </div>
    </article>

    <article class="card" style="margin-top: 12px;">
      <h3>Lab Notes</h3>
      <p class="muted">Notes are saved locally with IndexedDB.</p>
      <textarea
        class="note-input"
        data-note-input="${escapeHtml(experiment.id)}"
        rows="3"
        placeholder="Write your observations here..."
      ></textarea>
      <div class="action-row">
        <button type="button" class="btn btn--secondary btn--sm" data-action="save-note" data-experiment-id="${escapeHtml(experiment.id)}">
          Save Note
        </button>
        <span class="muted" data-note-status aria-live="polite"></span>
      </div>
    </article>
  `;
}
