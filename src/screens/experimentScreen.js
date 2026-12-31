import { getExperimentById } from '../experiments/index.js';
import { renderCircuitSimulator } from '../experiments/simulations/circuitSimulator.js';
import { renderReactionSimulator } from '../experiments/simulations/reactionSimulator.js';
import { renderPlantSimulator } from '../experiments/simulations/plantSimulator.js';
import { escapeHtml } from '../utils/dom.js';
import { getCategoryIcon, icon } from '../utils/icons.js';

export function renderExperimentScreen(experimentId) {
  const experiment = getExperimentById(experimentId);

  if (!experiment) {
    return `
      <section class="card accent-purple">
        <h2>Experiment Not Found</h2>
        <p class="muted">We could not find the requested lab module.</p>
        <button type="button" class="btn btn--sm" data-route="labs">${icon('arrowLeft')} Back to Labs</button>
      </section>
    `;
  }

  return `
    <div class="screen-toolbar">
      <button type="button" class="btn btn--ghost btn--sm" data-route="labs">
        ${icon('arrowLeft')} Back to Labs
      </button>
    </div>

    <section class="hero-card">
      <div class="hero-card__body">
        <span class="badge badge--hero">${escapeHtml(experiment.category)} • ${escapeHtml(experiment.level)}</span>
        <h2>${escapeHtml(experiment.title)}</h2>
        <p class="muted">${escapeHtml(experiment.objective)}</p>
      </div>
      <span class="icon-bubble icon-bubble--light">${icon(getCategoryIcon(experiment.category))}</span>
    </section>

    ${experiment.id === 'electrical-circuits' ? renderCircuitSimulator() : ''}
    ${experiment.id === 'chemical-reactions' ? renderReactionSimulator() : ''}
    ${experiment.id === 'plant-growth' ? renderPlantSimulator() : ''}

    <article class="card accent-blue" style="margin-top: 14px;">
      <h3>Aim</h3>
      <p>${escapeHtml(experiment.aim || experiment.objective)}</p>
    </article>

    <div class="grid" style="margin-top: 14px;">
      <article class="card accent-purple">
        <h3>Materials</h3>
        <ul class="info-list">
          ${(experiment.materials || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </article>

      <article class="card accent-indigo">
        <h3>Safety Information</h3>
        <ul class="info-list safety-list">
          ${(experiment.safety || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </article>
    </div>

    <article class="card accent-blue" style="margin-top: 14px;">
      <h3>Procedure</h3>
      <ol class="step-list">
        ${(experiment.procedure || experiment.steps).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
      </ol>
      <div class="action-row">
        <button type="button" class="btn btn--sm" data-action="mark-complete" data-experiment-id="${escapeHtml(experiment.id)}">
          ${icon('check')} Mark as Completed
        </button>
      </div>
    </article>

    <div class="grid" style="margin-top: 14px;">
      <article class="card accent-violet">
        <h3>Observations</h3>
        <ul class="info-list">
          ${(experiment.observations || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </article>

      <article class="card accent-blue">
        <h3>Result</h3>
        <p>${escapeHtml(experiment.result || '')}</p>
      </article>
    </div>

    <article class="card accent-purple" style="margin-top: 14px;">
      <h3>${icon('note')} Lab Notes</h3>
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
