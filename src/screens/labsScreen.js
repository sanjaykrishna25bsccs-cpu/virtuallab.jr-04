import { experiments, getCategories } from '../experiments/index.js';
import { renderExperimentCard } from '../components/experimentCard.js';
import { escapeHtml } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate'];

export function renderLabsScreen({
  category = 'All',
  difficulty = 'All',
  searchQuery = '',
  summary
} = {}) {
  const categories = ['All', ...getCategories()];
  const progressMap = new Map((summary?.records || []).map((rec) => [rec.experimentId, rec]));
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = experiments.filter((exp) => {
    const matchCategory = category === 'All' || exp.category === category;
    const matchDifficulty = difficulty === 'All' || exp.level === difficulty;
    const matchQuery =
      !normalizedQuery ||
      exp.title.toLowerCase().includes(normalizedQuery) ||
      exp.summary.toLowerCase().includes(normalizedQuery) ||
      exp.category.toLowerCase().includes(normalizedQuery) ||
      exp.level.toLowerCase().includes(normalizedQuery);

    return matchCategory && matchDifficulty && matchQuery;
  });

  const hasActiveFilter = category !== 'All' || difficulty !== 'All' || normalizedQuery.length > 0;

  return `
    <h2 class="section-title">Virtual Labs</h2>
    <p class="muted" style="margin-bottom: 12px;">
      Search experiments or filter by category and difficulty to start exploring.
    </p>

    <div class="rx-selectors" style="margin-bottom: 12px;">
      <label class="rx-field">
        <span class="muted">Search Experiments</span>
        <input
          type="search"
          class="rx-select"
          data-labs-search
          value="${escapeHtml(searchQuery)}"
          placeholder="Search by title, topic, or keyword..."
        />
      </label>
      <label class="rx-field">
        <span class="muted">Difficulty</span>
        <select class="rx-select" data-labs-difficulty>
          ${DIFFICULTIES.map(
            (lvl) => `
            <option value="${escapeHtml(lvl)}" ${lvl === difficulty ? 'selected' : ''}>
              ${lvl === 'All' ? 'All Difficulties' : escapeHtml(lvl)}
            </option>
          `
          ).join('')}
        </select>
      </label>
    </div>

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
      ${
        hasActiveFilter
          ? `<button type="button" class="btn btn--ghost btn--sm" data-action="clear-lab-filters">Clear Filters</button>`
          : ''
      }
    </div>

    ${
      filtered.length === 0
        ? `
          <article class="card accent-purple">
            <div class="empty-state">
              <span class="icon-bubble icon-bubble--purple">${icon('labs')}</span>
              <h3>No Experiments Found</h3>
              <p class="muted">Try a different search keyword or reset your category and difficulty filters.</p>
              <button type="button" class="btn btn--sm" data-action="clear-lab-filters">Reset Filters</button>
            </div>
          </article>
        `
        : `
          <div class="grid">
            ${filtered.map((exp) => renderExperimentCard(exp, progressMap.get(exp.id))).join('')}
          </div>
        `
    }
  `;
}
