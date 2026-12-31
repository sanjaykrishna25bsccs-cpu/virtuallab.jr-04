import { experiments, getCategories, getExperimentById, getExperimentsByCategory } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { escapeHtml } from '../utils/dom.js';
import { formatPercent, formatShortDate } from '../utils/format.js';
import { getCategoryAccent, getCategoryIcon, icon } from '../utils/icons.js';

function getBubbleModifier(accentClass) {
  switch (accentClass) {
    case 'accent-purple':
      return 'icon-bubble--purple';
    case 'accent-indigo':
      return 'icon-bubble--indigo';
    case 'accent-violet':
      return 'icon-bubble--violet';
    default:
      return '';
  }
}

export function renderHomeScreen({ summary } = {}) {
  const categories = getCategories();
  const completed = summary?.completed ?? 0;
  const inProgress = summary?.inProgress ?? 0;
  const total = experiments.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const recentRecords = [...(summary?.records || [])]
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 3);

  const nextExperiment =
    experiments.find((exp) => !(summary?.records || []).some((r) => r.experimentId === exp.id && r.completed)) ||
    experiments[0];

  return `
    <section class="hero-card">
      <div class="hero-card__body">
        <span class="badge badge--hero">${icon('sparkles')} Welcome Back</span>
        <h2>Hello, Young Scientist!</h2>
        <p class="muted">
          Explore Science. Learn by Doing. Pick a lab module, record your observations,
          and track your progress offline.
        </p>
        <div class="action-row">
          <button type="button" class="btn btn--hero" data-route="labs">
            Explore Labs ${icon('arrowRight')}
          </button>
          <button type="button" class="btn btn--hero-outline" data-route="experiment/${escapeHtml(nextExperiment.id)}">
            Continue: ${escapeHtml(nextExperiment.title)}
          </button>
        </div>
      </div>
      <span class="icon-bubble icon-bubble--light">${icon('labs')}</span>
    </section>

    <section class="dashboard-section">
      <div class="section-head">
        <h3 class="section-title">Your Progress</h3>
        <button type="button" class="btn btn--ghost btn--sm" data-route="progress">
          View All ${icon('arrowRight')}
        </button>
      </div>

      <div class="grid grid--stats" style="margin-bottom: 12px;">
        ${renderStatCard({
          label: 'Completed',
          value: `${completed}/${total}`,
          hint: formatPercent(completed, total),
          iconName: 'trophy',
          tone: 'purple'
        })}
        ${renderStatCard({
          label: 'In Progress',
          value: inProgress,
          hint: `${total} total modules`,
          iconName: 'layers',
          tone: 'blue'
        })}
      </div>

      <article class="card progress-panel">
        <div class="progress-panel__head">
          <span>Overall Lab Completion</span>
          <strong>${pct}%</strong>
        </div>
        <div class="progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <span class="progress-bar__fill" style="width: ${pct}%"></span>
        </div>
      </article>
    </section>

    <section class="dashboard-section">
      <h3 class="section-title">Quick Navigation</h3>
      <div class="quick-nav">
        <button type="button" class="quick-nav__item" data-route="labs">
          <span class="icon-bubble">${icon('labs')}</span>
          <span>
            <strong>Virtual Labs</strong>
            <small class="muted">Browse all experiments</small>
          </span>
        </button>
        <button type="button" class="quick-nav__item" data-route="progress">
          <span class="icon-bubble icon-bubble--purple">${icon('progress')}</span>
          <span>
            <strong>Progress</strong>
            <small class="muted">Stats &amp; saved history</small>
          </span>
        </button>
        <button type="button" class="quick-nav__item" data-route="experiment/${escapeHtml(nextExperiment.id)}">
          <span class="icon-bubble icon-bubble--indigo">${icon('note')}</span>
          <span>
            <strong>Lab Notebook</strong>
            <small class="muted">Next: ${escapeHtml(nextExperiment.title)}</small>
          </span>
        </button>
      </div>
    </section>

    <section class="dashboard-section">
      <h3 class="section-title">Experiment Categories</h3>
      <div class="grid">
        ${categories
          .map((category) => {
            const accentClass = getCategoryAccent(category);
            const bubbleModifier = getBubbleModifier(accentClass);
            const count = getExperimentsByCategory(category).length;
            return `
              <button type="button" class="card category-card ${accentClass}" data-open-category="${escapeHtml(category)}">
                <span class="icon-bubble ${bubbleModifier}">${icon(getCategoryIcon(category))}</span>
                <div class="category-card__text">
                  <h4>${escapeHtml(category)}</h4>
                  <p class="muted">${count} module${count === 1 ? '' : 's'}</p>
                </div>
                <span class="category-card__arrow">${icon('arrowRight')}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="dashboard-section">
      <h3 class="section-title">Recent Activities</h3>
      <article class="card accent-blue">
        ${
          recentRecords.length === 0
            ? `
              <div class="empty-state">
                <span class="icon-bubble icon-bubble--purple">${icon('sparkles')}</span>
                <p class="muted">No recent lab activity yet. Open your first experiment to get started!</p>
                <button type="button" class="btn btn--sm" data-route="labs">Open Virtual Labs</button>
              </div>
            `
            : `
              <ul class="activity-list">
                ${recentRecords
                  .map((rec) => {
                    const exp = getExperimentById(rec.experimentId);
                    const title = exp ? exp.title : rec.experimentId;
                    return `
                      <li class="activity-list__item">
                        <div>
                          <strong>${escapeHtml(title)}</strong>
                          <span class="muted"> • ${escapeHtml(formatShortDate(rec.updatedAt))}</span>
                        </div>
                        <span class="status-pill">${rec.completed ? 'Completed' : 'In Progress'}</span>
                      </li>
                    `;
                  })
                  .join('')}
              </ul>
            `
        }
      </article>
    </section>
  `;
}
