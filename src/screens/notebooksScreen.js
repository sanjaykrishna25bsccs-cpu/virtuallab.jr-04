import { experiments, getExperimentById } from '../experiments/index.js';
import { escapeHtml } from '../utils/dom.js';
import { formatShortDate } from '../utils/format.js';
import { getCategoryAccent, getCategoryIcon, icon } from '../utils/icons.js';

export function renderNotebooksScreen({ notes = [] } = {}) {
  const sortedNotes = [...notes].sort(
    (a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
  );

  const expOptions = experiments
    .map((exp) => `<option value="${escapeHtml(exp.id)}">${escapeHtml(exp.title)}</option>`)
    .join('');

  return `
    <h2 class="section-title">Lab Notebooks</h2>
    <p class="muted" style="margin-bottom: 14px;">
      Add, view, edit, and delete your experiment notes. All entries persist locally with IndexedDB.
    </p>

    <article class="card accent-blue" style="margin-bottom: 16px;">
      <h3 data-nb-form-title>${icon('note')} Add Notebook Entry</h3>
      <form class="nb-form" data-nb-form>
        <div class="rx-selectors">
          <label class="rx-field">
            <span class="muted">Experiment</span>
            <select class="rx-select" name="experimentId" data-nb-exp>
              ${expOptions}
            </select>
          </label>
          <label class="rx-field">
            <span class="muted">Entry Title</span>
            <input
              type="text"
              class="rx-select"
              name="title"
              data-nb-title
              placeholder="e.g., Bulb brightness test"
            />
          </label>
        </div>
        <label class="rx-field">
          <span class="muted">Observations &amp; Notes</span>
          <textarea
            class="note-input"
            name="content"
            data-nb-content
            rows="3"
            required
            placeholder="Write your observations, measurements, or questions..."
          ></textarea>
        </label>
        <div class="action-row">
          <button type="submit" class="btn btn--sm" data-nb-submit>
            ${icon('check')} Save Entry
          </button>
          <button type="button" class="btn btn--ghost btn--sm" data-nb-cancel hidden>
            Cancel Edit
          </button>
          <span class="muted" data-nb-status aria-live="polite"></span>
        </div>
      </form>
    </article>

    <h3 class="section-title">Saved Entries (${sortedNotes.length})</h3>
    ${
      sortedNotes.length === 0
        ? `
          <article class="card accent-purple">
            <div class="empty-state">
              <span class="icon-bubble icon-bubble--purple">${icon('note')}</span>
              <p class="muted">No notebook entries saved yet. Add your first observation above!</p>
            </div>
          </article>
        `
        : `
          <div class="grid">
            ${sortedNotes
              .map((note) => {
                const exp = getExperimentById(note.experimentId);
                const expTitle = exp ? exp.title : note.experimentId;
                const accent = exp ? getCategoryAccent(exp.category) : 'accent-blue';
                const iconName = exp ? getCategoryIcon(exp.category) : 'note';
                const entryTitle = note.title || `${expTitle} Notes`;

                return `
                  <article class="card ${accent}">
                    <div class="experiment-card__head">
                      <span class="icon-bubble">${icon(iconName)}</span>
                      <span class="status-pill">${escapeHtml(formatShortDate(note.updatedAt))}</span>
                    </div>
                    <span class="badge">${escapeHtml(expTitle)}</span>
                    <h4>${escapeHtml(entryTitle)}</h4>
                    <p class="muted" style="white-space: pre-wrap;">${escapeHtml(note.content)}</p>
                    <div class="action-row">
                      <button
                        type="button"
                        class="btn btn--secondary btn--sm"
                        data-nb-edit="${escapeHtml(note.experimentId)}"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        class="btn btn--ghost btn--sm"
                        data-nb-delete="${escapeHtml(note.experimentId)}"
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        `
    }
  `;
}
