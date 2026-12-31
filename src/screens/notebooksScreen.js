import { experiments } from '../experiments/index.js';
import { escapeHtml } from '../utils/dom.js';
import { formatShortDate } from '../utils/format.js';
import { getCategoryAccent, getCategoryIcon, icon } from '../utils/icons.js';

export function renderNotebooksScreen({ notes = [] } = {}) {
  const noteMap = new Map(notes.map((n) => [n.experimentId, n]));

  return `
    <h2 class="section-title">Lab Notebooks</h2>
    <p class="muted" style="margin-bottom: 14px;">
      Review your saved observations for each experiment. All notes are stored offline with IndexedDB.
    </p>

    <div class="grid">
      ${experiments
        .map((exp) => {
          const note = noteMap.get(exp.id);
          const hasNote = Boolean(note?.content);
          const accent = getCategoryAccent(exp.category);
          return `
            <article class="card ${accent}">
              <div class="experiment-card__head">
                <span class="icon-bubble">${icon(getCategoryIcon(exp.category))}</span>
                <span class="status-pill">${hasNote ? 'Saved' : 'Empty'}</span>
              </div>
              <h3>${escapeHtml(exp.title)}</h3>
              <p class="muted">
                ${
                  hasNote
                    ? escapeHtml(note.content.slice(0, 120)) + (note.content.length > 120 ? '…' : '')
                    : 'No observations recorded yet for this experiment.'
                }
              </p>
              ${
                hasNote
                  ? `<small class="muted">Updated ${escapeHtml(formatShortDate(note.updatedAt))}</small>`
                  : ''
              }
              <button type="button" class="btn btn--sm" data-route="experiment/${escapeHtml(exp.id)}">
                ${hasNote ? 'Edit Note' : 'Write Note'} ${icon('arrowRight')}
              </button>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}
