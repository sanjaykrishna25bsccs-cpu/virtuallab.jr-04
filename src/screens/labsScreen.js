import { getCategories, getExperimentsByCategory } from '../experiments/index.js';
import { renderExperimentCard } from '../components/experimentCard.js';
import { escapeHtml } from '../utils/dom.js';

export function renderLabsScreen({ category = 'All', summary } = {}) {
  const categories = ['All', ...getCategories()];
  const filtered = getExperimentsByCategory(category);
  const progressMap = new Map((summary?.records || []).map((rec) => [rec.experimentId, rec]));

  return `
    <h2 class="section-title">Virtual Labs</h2>
    <p class="muted" style="margin-bottom: 12px;">
      Filter by science category and open a module to view guided steps and lab notes.
    </p>

    <div class="filter-row" role="tablist" aria-label="Filter experiments by category">
      ${categories
        .map((cat) => {
          const isActive = cat === category;
          return `
            <button
              type="button"
              class="chip ${isActive ? 'chip--active' : ''}"
              data-category="${escapeHtml(cat)}"
              role="tab"
              aria-selected="${isActive ? 'true' : 'false'}"
            >
              ${escapeHtml(cat)}
            </button>
          `;
        })
        .join('')}
    </div>

    <div class="grid">
      ${filtered.map((exp) => renderExperimentCard(exp, progressMap.get(exp.id))).join('')}
    </div>
  `;
}
