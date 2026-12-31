import { experiments } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { escapeHtml } from '../utils/dom.js';
import { formatPercent } from '../utils/format.js';
import { icon } from '../utils/icons.js';

const AVATAR_OPTIONS = [
  { id: 'user', label: 'Explorer' },
  { id: 'physics', label: 'Physicist' },
  { id: 'chemistry', label: 'Chemist' },
  { id: 'biology', label: 'Biologist' },
  { id: 'space', label: 'Astronomer' },
  { id: 'trophy', label: 'Champion' }
];

export function renderProfileScreen({ summary, notesCount = 0, quizScores = [], profile = null } = {}) {
  const studentName = profile?.name || 'Young Scientist';
  const studentIcon = profile?.iconName || 'user';
  const completed = summary?.completed ?? 0;
  const total = experiments.length;
  const totalQuizCorrect = quizScores.reduce((acc, item) => acc + (item.correct || 0), 0);

  const achievements = [
    { title: 'First Discovery', unlocked: completed >= 1 },
    { title: 'Lab Explorer', unlocked: completed >= 3 },
    { title: 'Curious Note-Taker', unlocked: notesCount >= 1 },
    { title: 'Quiz Whiz', unlocked: totalQuizCorrect >= 3 }
  ];

  return `
    <section class="hero-card">
      <div class="hero-card__body">
        <span class="badge badge--hero">${icon(studentIcon)} Student Profile</span>
        <h2>${escapeHtml(studentName)}</h2>
        <p class="muted">VirtualLab Jr • Saved locally with IndexedDB</p>
      </div>
      <span class="icon-bubble icon-bubble--light">${icon(studentIcon)}</span>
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
        hint: `${totalQuizCorrect} quiz correct`,
        iconName: 'note',
        tone: 'blue'
      })}
    </div>

    <article class="card accent-blue" style="margin-bottom: 16px;">
      <h3>Edit Profile</h3>
      <form class="nb-form" data-profile-form>
        <label class="rx-field">
          <span class="muted">Student Name</span>
          <input
            type="text"
            class="rx-select"
            name="name"
            data-profile-name
            value="${escapeHtml(studentName)}"
            maxlength="40"
            required
          />
        </label>

        <div class="rx-field">
          <span class="muted">Choose Avatar Icon</span>
          <div class="filter-row" style="margin-bottom: 0;">
            ${AVATAR_OPTIONS.map((opt) => {
              const isActive = opt.id === studentIcon;
              return `
                <button
                  type="button"
                  class="chip ${isActive ? 'chip--active' : ''}"
                  data-profile-icon-choice="${opt.id}"
                >
                  ${icon(opt.id)} ${escapeHtml(opt.label)}
                </button>
              `;
            }).join('')}
          </div>
          <input type="hidden" name="iconName" data-profile-icon value="${escapeHtml(studentIcon)}" />
        </div>

        <div class="action-row">
          <button type="submit" class="btn btn--sm">
            ${icon('check')} Save Profile
          </button>
          <span class="muted" data-profile-status aria-live="polite"></span>
        </div>
      </form>
    </article>

    <article class="card accent-purple" style="margin-bottom: 16px;">
      <h3>Achievements</h3>
      <div class="filter-row" style="margin-bottom: 0;">
        ${achievements
          .map(
            (ach) => `
          <span class="status-pill ${ach.unlocked ? 'status-pill--active' : ''}">
            ${icon('trophy')} ${escapeHtml(ach.title)} ${ach.unlocked ? '✓' : ''}
          </span>
        `
          )
          .join('')}
      </div>
    </article>

    <article class="card accent-indigo">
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
