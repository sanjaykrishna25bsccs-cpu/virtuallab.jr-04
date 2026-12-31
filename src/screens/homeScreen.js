import { experiments } from '../experiments/registry.js';

export function renderHomeScreen() {
  const categories = [...new Set(experiments.map((exp) => exp.category))];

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

    <h3 class="section-title">Lab Categories</h3>
    <div class="grid">
      ${categories
        .map(
          (category) => `
        <article class="card">
          <h4>${category}</h4>
          <p class="muted">Interactive experiments ready for the next build phase.</p>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}
