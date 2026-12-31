export function renderProgressScreen() {
  return `
    <h2 class="section-title">Your Progress</h2>
    <article class="card">
      <span class="badge">IndexedDB Ready</span>
      <h3>Offline Progress Tracking</h3>
      <p class="muted">
        Completed experiments, observations, and quiz scores will be stored locally using
        IndexedDB so VIRTUALLAB.JR works seamlessly offline.
      </p>
    </article>
  `;
}
