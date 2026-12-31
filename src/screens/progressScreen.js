import { experiments, getExperimentById } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { formatPercent, formatShortDate } from '../utils/format.js';
import { escapeHtml } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

function computeAchievements({ completed, notesCount, totalQuizCorrect }) {
  return [
    {
      title: 'First Discovery',
      desc: 'Complete at least 1 experiment.',
      unlocked: completed >= 1
    },
    {
      title: 'Lab Explorer',
      desc: 'Complete 3 or more experiments.',
      unlocked: completed >= 3
    },
    {
      title: 'Curious Note-Taker',
      desc: 'Save at least 1 observation in your Lab Notebook.',
      unlocked: notesCount >= 1
    },
    {
      title: 'Quiz Whiz',
      desc: 'Answer 3 or more quiz questions correctly.',
      unlocked: totalQuizCorrect >= 3
    }
  ];
}

export function renderProgressScreen({ summary, notesCount = 0, quizScores = [] } = {}) {
  const completed = summary?.completed ?? 0;
  const inProgress = summary?.inProgress ?? 0;
  const total = experiments.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const records = summary?.records || [];

  const totalQuizCorrect = quizScores.reduce((acc, item) => acc + (item.correct || 0), 0);
  const totalQuizQuestions = quizScores.reduce((acc, item) => acc + (item.total || 0), 0);
  const achievements = computeAchievements({ completed, notesCount, totalQuizCorrect });
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return `
    <h2 class="section-title">Progress Dashboard</h2>
    <p class="muted" style="margin-bottom: 14px;">
      Track your completed experiments, quiz scores, and achievements—saved locally in IndexedDB.
    </p>

    <div class="grid grid--stats" style="margin-bottom: 14px;">
      ${renderStatCard({
        label: 'Completed',
        value: `${completed}/${total}`,
        hint: formatPercent(completed, total),
        iconName: 'trophy',
        tone: 'purple'
      })}
      ${renderStatCard({
        label: 'Quiz Score',
        value: `${totalQuizCorrect}/${totalQuizQuestions || 0}`,
        hint: totalQuizQuestions ? formatPercent(totalQuizCorrect, totalQuizQuestions) : 'No attempts yet',
        iconName: 'quiz',
        tone: 'blue'
      })}
    </div>

    <article class="card progress-panel" style="margin-bottom: 16px;">
      <div class="progress-panel__head">
        <span>Overall Lab Completion (${inProgress} in progress)</span>
        <strong>${pct}%</strong>
      </div>
      <div class="progress-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <span class="progress-bar__fill" style="width: ${pct}%"></span>
      </div>
    </article>

    <section class="dashboard-section">
      <h3 class="section-title">Quiz Scores by Category</h3>
      <article class="card accent-purple">
        ${
          quizScores.length === 0
            ? `<p class="muted">No quiz scores recorded yet. Take a quiz to save your score here!</p>`
            : `<ul class="activity-list">
                ${quizScores
                  .map(
                    (item) => `
                  <li class="activity-list__item">
                    <span><strong>${escapeHtml(item.category)}</strong></span>
                    <span class="status-pill status-pill--active">${item.correct}/${item.total} (${formatPercent(item.correct, item.total)})</span>
                    <span class="muted">${escapeHtml(formatShortDate(item.updatedAt))}</span>
                  </li>`
                  )
                  .join('')}
              </ul>`
        }
      </article>
    </section>

    <section class="dashboard-section">
      <h3 class="section-title">Achievements (${unlockedCount}/${achievements.length})</h3>
      <div class="grid">
        ${achievements
          .map(
            (ach) => `
          <article class="card ${ach.unlocked ? 'accent-blue' : 'accent-indigo'}">
            <div class="experiment-card__head">
              <span class="icon-bubble ${ach.unlocked ? 'icon-bubble--purple' : ''}">${icon('trophy')}</span>
              <span class="status-pill ${ach.unlocked ? 'status-pill--active' : ''}">
                ${ach.unlocked ? 'Unlocked' : 'Locked'}
              </span>
            </div>
            <h4>${escapeHtml(ach.title)}</h4>
            <p class="muted">${escapeHtml(ach.desc)}</p>
          </article>
        `
          )
          .join('')}
      </div>
    </section>

    <section class="dashboard-section">
      <h3 class="section-title">Completed &amp; Active Experiments</h3>
      <article class="card accent-blue">
        <span class="badge badge--purple">${icon('note')} IndexedDB Persistent Storage</span>
        ${
          records.length === 0
            ? `<p class="muted">No experiment activity saved yet. Open a module in Experiments to get started.</p>`
            : `<ul class="activity-list">
                ${records
                  .map((rec) => {
                    const exp = getExperimentById(rec.experimentId);
                    const title = exp ? exp.title : rec.experimentId;
                    return `
                  <li class="activity-list__item">
                    <span><strong>${escapeHtml(title)}</strong></span>
                    <span class="status-pill ${rec.completed ? 'status-pill--active' : ''}">
                      ${rec.completed ? 'Completed' : 'In Progress'}
                    </span>
                    <span class="muted">${escapeHtml(formatShortDate(rec.updatedAt))}</span>
                  </li>`;
                  })
                  .join('')}
              </ul>`
        }
      </article>
    </section>
  `;
}
