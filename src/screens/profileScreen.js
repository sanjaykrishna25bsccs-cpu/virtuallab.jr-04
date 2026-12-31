import { experiments } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { formatPercent } from '../utils/format.js';
import { icon } from '../utils/icons.js';

export function renderProfileScreen({ summary, notesCount = 0 } = {}) {
  const completed = summary?.completed ?? 0;
  const total = experiments.length;

  return `
    <section class="hero-card">
      <div class="hero-card__body">
        <span class="badge badge--hero">${icon('user')} Student Profile</span>
        <h2>Young Scientist</h2>
        <p class="muted">VirtualLab Jr • Explore Science. Learn by Doing.</p>
      </div>
      <span class="icon-bubble icon-bubble--light">${icon('user')}</span>
    </section>

    <div class="grid grid--stats" style="margin-bottom: 16px;">
      ${renderStatCard({
        label: 'Completed',
        value: `${completed}/${total}`,
        hint: formatPercent(completed, total),
        iconName: 'trophy',
        tone: 'purple'
      })}
      ${renderStatCard({
        label: 'Saved Notes',
        value: notesCount,
        hint: 'Offline entries',
        iconName: 'note',
        tone: 'blue'
      })}
    </div>

    <article class="card accent-blue">
      <h3>Quick Actions</h3>
      <div class="action-row">
        <button type="button" class="btn btn--sm" data-route="progress">
          ${icon('progress')} Detailed Progress
        </button>
        <button type="button" class="btn btn--secondary btn--sm" data-action="replay-onboarding">
          ${icon('sparkles')} Replay Onboarding
        </button>
      </div>
    </article>
  `;
}
