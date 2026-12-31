import { escapeHtml } from '../utils/dom.js';

export function renderStatCard({ label, value, hint = '' }) {
  return `
    <article class="card stat-card">
      <span class="stat-card__label muted">${escapeHtml(label)}</span>
      <strong class="stat-card__value">${escapeHtml(value)}</strong>
      ${hint ? `<span class="stat-card__hint muted">${escapeHtml(hint)}</span>` : ''}
    </article>
  `;
}
