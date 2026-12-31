import { escapeHtml } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

export function renderStatCard({ label, value, hint = '', iconName = 'sparkles', tone = 'blue' }) {
  const bubbleClass = tone === 'purple' ? 'icon-bubble icon-bubble--purple' : 'icon-bubble';

  return `
    <article class="card stat-card">
      <span class="${bubbleClass}">${icon(iconName)}</span>
      <div class="stat-card__content">
        <span class="stat-card__label muted">${escapeHtml(label)}</span>
        <strong class="stat-card__value">${escapeHtml(value)}</strong>
        ${hint ? `<span class="stat-card__hint muted">${escapeHtml(hint)}</span>` : ''}
      </div>
    </article>
  `;
}
