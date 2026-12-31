import { experiments, getCategories } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { formatPercent } from '../utils/format.js';
import { getCategoryAccent, getCategoryIcon, icon } from '../utils/icons.js';

export function renderHomeScreen({ summary } = {}) {
  const categories = getCategories();
  const completed = summary?.completed ?? 0;
  const total = experiments.length;

  return `
    <section class="hero-card">
      <div class="hero-card__body">
        <span class="badge badge--hero">${icon('sparkles')} VIRTUALLAB.JR</span>
        <h2>Explore Science. Learn by Doing.</h2>
        <p class="muted">
          Welcome to your interactive science lab. Run hands-on simulations, observe results,
          and track your discoveries right in the browser or on Android.
        </p>
        <button type="button" class="btn btn--hero" data-route="labs">
          Open Virtual Labs ${icon('arrowRight')}
        </button>
      </div>
      <span class="icon-bubble icon-bubble--light">${icon('labs')}</span>
    </section>

    <div class="grid grid--stats" style="margin-bottom: 18px;">
      ${renderStatCard({
        label: 'Modules',
        value: total,
        hint: `${categories.length} categories`,
        iconName: 'layers',
        tone: 'blue'
      })}
      ${renderStatCard({
        label: 'Completed',
        value: completed,
        hint: formatPercent(completed, total),
        iconName: 'trophy',
        tone: 'purple'
      })}
    </div>

    <h3 class="section-title">Lab Categories</h3>
    <div class="grid">
      ${categories
        .map((category) => {
          const accentClass = getCategoryAccent(category);
          const bubbleModifier =
            accentClass === 'accent-purple'
              ? 'icon-bubble--purple'
              : accentClass === 'accent-indigo'
                ? 'icon-bubble--indigo'
                : accentClass === 'accent-violet'
                  ? 'icon-bubble--violet'
                  : '';
          return `
        <article class="card ${accentClass}">
          <span class="icon-bubble ${bubbleModifier}">${icon(getCategoryIcon(category))}</span>
          <h4>${category}</h4>
          <p class="muted">Modular experiments ready to open and explore.</p>
        </article>
      `;
        })
        .join('')}
    </div>
  `;
}
