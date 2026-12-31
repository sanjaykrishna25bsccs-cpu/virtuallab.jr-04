import { experiments } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { formatPercent, formatShortDate } from '../utils/format.js';
import { escapeHtml } from '../utils/dom.js';

export function renderProgressScreen({ summary } = {}) {
  const completed = summary?.completed ?? 0;
  const inProgress = summary?.inProgress ?? 0;
  const total = experiments.length;
  const records = summary?.records || [];

  return `
    <h2 class="section-title">Your Progress</h2>
    <div class="grid grid--stats" style="margin-bottom: 16px;">
      ${renderStatCard({ label: 'Completed', value: completed, hint: formatPercent(completed, total) })}
      ${renderStatCard({ label: 'In Progress', value: inProgress, hint: `of ${total} modules` })}
    </div>

    <article class="card">
      <span class="badge">IndexedDB Ready</span>
      <h3>Local Activity Log</h3>
      ${
        records.length === 0
          ? `<p class="muted">No experiment activity saved yet. Open a module in Virtual Labs to get started.</p>`
          : `<ul class="activity-list">
              ${records
                .map(
                  (rec) => `
                <li>
                  <strong>${escapeHtml(rec.experimentId)}</strong> —
                  ${rec.completed ? 'Completed' : 'In Progress'}
                  <span class="muted">(${escapeHtml(formatShortDate(rec.updatedAt))})</span>
                </li>`
                )
                .join('')}
            </ul>`
      }
    </article>
  `;
}
