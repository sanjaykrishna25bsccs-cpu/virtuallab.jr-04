import { experiments } from '../experiments/registry.js';

export function renderLabsScreen() {
  return `
    <h2 class="section-title">Virtual Labs</h2>
    <p class="muted" style="margin-bottom: 12px;">
      Select a science module to explore. Interactive simulations will be added step by step.
    </p>
    <div class="grid">
      ${experiments
        .map(
          (exp) => `
        <article class="card">
          <span class="badge">${exp.category} • ${exp.level}</span>
          <h3>${exp.title}</h3>
          <p class="muted">${exp.summary}</p>
          <span class="muted">Status: ${exp.status}</span>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}
