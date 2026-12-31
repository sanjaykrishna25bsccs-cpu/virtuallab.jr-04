import { experiments, getCategories } from '../experiments/index.js';
import { renderStatCard } from '../components/statCard.js';
import { formatPercent } from '../utils/format.js';

export function renderHomeScreen({ summary } = {}) {
  const categories = getCategories();
  const completed = summary?.completed ?? 0;
  const total = experiments.length;

  return `
    <section class="hero-card">
      <span class="badge">VIRTUALLAB.JR</span>
      <h2>Explore Science. Learn by Doing.</h2>
      <p class="muted">
        Welcome to your interactive science lab. Run hands-on simulations, observe results,
        and track your discoveries right in the browser or on Android.
      </p>
      <button type="button" class="btn" data-route="labs">Open Virtual Labs</button>
    </section>

    <div class="grid grid--stats" style="margin-bottom: 16px;">
      ${renderStatCard({ label: 'Modules', value: total, hint: `${categories.length} categories` })}
      ${renderStatCard({ label: 'Completed', value: completed, hint: formatPercent(completed, total) })}
    </div>

    <h3 class="section-title">Lab Categories</h3>
    <div class="grid">
      ${categories
        .map(
          (category) => `
        <article class="card">
          <h4>${category}</h4>
          <p class="muted">Modular experiments ready to open and explore.</p>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}
