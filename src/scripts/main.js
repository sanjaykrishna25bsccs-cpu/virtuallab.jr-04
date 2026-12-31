import '../styles/main.css';
import '../styles/components.css';
import { renderHeader } from '../components/header.js';
import { renderBottomNav } from '../components/bottomNav.js';
import { experiments } from '../experiments/index.js';
import { progressService } from '../services/progressService.js';
import { storageService } from '../services/storageService.js';
import { qs, qsa } from '../utils/dom.js';
import { getInitialRoute, getNavRoute, parseRoute, renderRoute } from './router.js';

const appRoot = qs('#app');
let currentRoute = getInitialRoute();
let activeCategory = 'All';

function navigateTo(rawRoute) {
  const nextRoute = parseRoute(rawRoute);
  currentRoute = nextRoute;
  const hash = nextRoute.param ? `${nextRoute.name}/${nextRoute.param}` : nextRoute.name;
  if (window.location.hash !== `#${hash}`) {
    window.location.hash = hash;
  }
  renderApp();
}

async function hydrateExperimentScreen(experimentId) {
  await progressService.markStarted(experimentId).catch(() => {});
  const noteInput = qs(`[data-note-input="${experimentId}"]`, appRoot);
  if (noteInput) {
    const saved = await storageService.getNote(experimentId).catch(() => null);
    if (saved?.content) noteInput.value = saved.content;
  }
}

function bindEvents() {
  qsa('[data-route]', appRoot).forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-route');
      if (target) navigateTo(target);
    });
  });

  qsa('[data-category]', appRoot).forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.getAttribute('data-category') || 'All';
      renderApp();
    });
  });

  const completeBtn = qs('[data-action="mark-complete"]', appRoot);
  if (completeBtn) {
    completeBtn.addEventListener('click', async () => {
      const experimentId = completeBtn.getAttribute('data-experiment-id');
      if (!experimentId) return;
      await progressService.markCompleted(experimentId).catch(() => {});
      completeBtn.textContent = 'Completed ✓';
      completeBtn.disabled = true;
    });
  }

  const saveNoteBtn = qs('[data-action="save-note"]', appRoot);
  if (saveNoteBtn) {
    saveNoteBtn.addEventListener('click', async () => {
      const experimentId = saveNoteBtn.getAttribute('data-experiment-id');
      const noteInput = qs(`[data-note-input="${experimentId}"]`, appRoot);
      const statusEl = qs('[data-note-status]', appRoot);
      if (!experimentId || !noteInput) return;
      try {
        await storageService.saveNote(experimentId, noteInput.value.trim());
        if (statusEl) statusEl.textContent = 'Saved locally';
      } catch {
        if (statusEl) statusEl.textContent = 'Storage unavailable';
      }
    });
  }
}

async function renderApp() {
  const summary = await progressService.getSummary(experiments.length);
  const navRoute = getNavRoute(currentRoute);

  appRoot.innerHTML = `
    <div class="app-shell">
      ${renderHeader()}
      <main class="app-content">
        ${renderRoute(currentRoute, { category: activeCategory, summary })}
      </main>
      ${renderBottomNav(navRoute)}
    </div>
  `;

  bindEvents();

  if (currentRoute.name === 'experiment' && currentRoute.param) {
    hydrateExperimentScreen(currentRoute.param);
  }
}

window.addEventListener('hashchange', () => {
  const nextRoute = parseRoute(window.location.hash);
  if (nextRoute.name !== currentRoute.name || nextRoute.param !== currentRoute.param) {
    currentRoute = nextRoute;
    renderApp();
  }
});

renderApp();
