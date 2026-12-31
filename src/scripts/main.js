import '../styles/main.css';
import '../styles/components.css';
import { renderHeader } from '../components/header.js';
import { renderBottomNav } from '../components/bottomNav.js';
import { experiments } from '../experiments/index.js';
import { mountCircuitSimulator } from '../experiments/simulations/circuitSimulator.js';
import { mountReactionSimulator } from '../experiments/simulations/reactionSimulator.js';
import { mountPlantSimulator } from '../experiments/simulations/plantSimulator.js';
import { QUIZ_ITEMS } from '../screens/quizzesScreen.js';
import { progressService } from '../services/progressService.js';
import { storageService } from '../services/storageService.js';
import { qs, qsa } from '../utils/dom.js';
import { getNavRoute, isFullScreenRoute, parseRoute, renderRoute } from './router.js';

const SPLASH_DURATION_MS = 1800;
const appRoot = qs('#app');
const initialHash = window.location.hash.replace(/^#/, '').trim();
let currentRoute = initialHash ? parseRoute(initialHash) : { name: 'splash', param: null };
let activeCategory = 'All';
let activeDifficulty = 'All';
let searchQuery = '';
let quizCategory = 'All';
let quizAnswers = {};
let onboardingStep = 0;
let splashTimer = null;

function navigateTo(rawRoute, { replaceHash = false } = {}) {
  const nextRoute = parseRoute(rawRoute);
  currentRoute = nextRoute;
  const hash = nextRoute.param ? `${nextRoute.name}/${nextRoute.param}` : nextRoute.name;
  if (replaceHash) {
    window.history.replaceState(null, '', `#${hash}`);
  } else if (window.location.hash !== `#${hash}`) {
    window.location.hash = hash;
  }
  renderApp();
}

function scheduleSplashTransition() {
  if (splashTimer) clearTimeout(splashTimer);
  splashTimer = setTimeout(() => {
    const splashEl = qs('.splash-screen', appRoot);
    if (splashEl) splashEl.classList.add('splash-screen--exit');
    const targetRoute = storageService.isFirstTimeUser() ? 'welcome' : 'home';
    setTimeout(() => navigateTo(targetRoute, { replaceHash: true }), 260);
  }, SPLASH_DURATION_MS);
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

  qsa('[data-open-category]', appRoot).forEach((card) => {
    card.addEventListener('click', () => {
      activeCategory = card.getAttribute('data-open-category') || 'All';
      navigateTo('labs');
    });
  });

  qsa('[data-category]', appRoot).forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCategory = chip.getAttribute('data-category') || 'All';
      renderApp();
    });
  });

  const labsSearch = qs('[data-labs-search]', appRoot);
  if (labsSearch) {
    labsSearch.addEventListener('input', () => {
      searchQuery = labsSearch.value;
      renderApp();
    });
  }

  const labsDifficulty = qs('[data-labs-difficulty]', appRoot);
  if (labsDifficulty) {
    labsDifficulty.addEventListener('change', () => {
      activeDifficulty = labsDifficulty.value || 'All';
      renderApp();
    });
  }

  qsa('[data-action="clear-lab-filters"]', appRoot).forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = 'All';
      activeDifficulty = 'All';
      searchQuery = '';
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

  const skipBtn = qs('[data-action="skip-onboarding"]', appRoot);
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      storageService.completeOnboarding();
      onboardingStep = 0;
      navigateTo('home');
    });
  }

  const nextBtn = qs('[data-action="next-onboarding"]', appRoot);
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      onboardingStep += 1;
      renderApp();
    });
  }

  qsa('[data-onboarding-step]', appRoot).forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-onboarding-step'));
      if (!Number.isNaN(idx)) {
        onboardingStep = idx;
        renderApp();
      }
    });
  });

  const onboardingBtn = qs('[data-action="complete-onboarding"]', appRoot);
  if (onboardingBtn) {
    onboardingBtn.addEventListener('click', () => {
      storageService.completeOnboarding();
      onboardingStep = 0;
      navigateTo('home');
    });
  }

  const replayBtn = qs('[data-action="replay-onboarding"]', appRoot);
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      onboardingStep = 0;
      navigateTo('welcome');
    });
  }

  qsa('[data-quiz-category]', appRoot).forEach((chip) => {
    chip.addEventListener('click', () => {
      quizCategory = chip.getAttribute('data-quiz-category') || 'All';
      renderApp();
    });
  });

  const retryQuizBtn = qs('[data-action="retry-quiz"]', appRoot);
  if (retryQuizBtn) {
    retryQuizBtn.addEventListener('click', () => {
      quizAnswers = {};
      renderApp();
    });
  }

  qsa('[data-quiz-choice]', appRoot).forEach((btn) => {
    btn.addEventListener('click', async () => {
      const quizId = btn.getAttribute('data-quiz-id');
      const choice = btn.getAttribute('data-quiz-choice');
      if (quizId && choice) {
        quizAnswers = { ...quizAnswers, [quizId]: choice };
        const qItem = QUIZ_ITEMS.find((q) => q.id === quizId);
        if (qItem) {
          const catQuestions = QUIZ_ITEMS.filter((q) => q.category === qItem.category);
          const correct = catQuestions.filter((q) => quizAnswers[q.id] === q.answer).length;
          await storageService.saveQuizScore(qItem.category, correct, catQuestions.length).catch(() => {});
        }
        renderApp();
      }
    });
  });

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

  const profileForm = qs('[data-profile-form]', appRoot);
  if (profileForm) {
    const nameInput = qs('[data-profile-name]', profileForm);
    const iconInput = qs('[data-profile-icon]', profileForm);
    const statusEl = qs('[data-profile-status]', profileForm);

    qsa('[data-profile-icon-choice]', profileForm).forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-profile-icon-choice') || 'user';
        iconInput.value = chosen;
        qsa('[data-profile-icon-choice]', profileForm).forEach((b) =>
          b.classList.toggle('chip--active', b === btn)
        );
      });
    });

    profileForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = nameInput.value.trim() || 'Young Scientist';
      const iconName = iconInput.value || 'user';
      try {
        await storageService.saveProfile({ name, iconName });
        renderApp();
      } catch {
        if (statusEl) statusEl.textContent = 'Storage unavailable';
      }
    });
  }

  const nbForm = qs('[data-nb-form]', appRoot);
  if (nbForm) {
    const expSelect = qs('[data-nb-exp]', nbForm);
    const titleInput = qs('[data-nb-title]', nbForm);
    const contentInput = qs('[data-nb-content]', nbForm);
    const formTitle = qs('[data-nb-form-title]', appRoot);
    const submitBtn = qs('[data-nb-submit]', nbForm);
    const cancelBtn = qs('[data-nb-cancel]', nbForm);
    const statusEl = qs('[data-nb-status]', nbForm);

    nbForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const experimentId = expSelect.value;
      const title = titleInput.value.trim();
      const content = contentInput.value.trim();
      if (!experimentId || !content) return;
      try {
        await storageService.saveNote(experimentId, content, title);
        renderApp();
      } catch {
        if (statusEl) statusEl.textContent = 'Storage unavailable';
      }
    });

    cancelBtn.addEventListener('click', () => {
      nbForm.reset();
      if (formTitle) formTitle.textContent = 'Add Notebook Entry';
      if (submitBtn) submitBtn.textContent = 'Save Entry';
      cancelBtn.hidden = true;
    });

    qsa('[data-nb-edit]', appRoot).forEach((btn) => {
      btn.addEventListener('click', async () => {
        const experimentId = btn.getAttribute('data-nb-edit');
        const note = await storageService.getNote(experimentId).catch(() => null);
        if (!note) return;
        expSelect.value = note.experimentId;
        titleInput.value = note.title || '';
        contentInput.value = note.content || '';
        if (formTitle) formTitle.textContent = 'Edit Notebook Entry';
        if (submitBtn) submitBtn.textContent = 'Update Entry';
        cancelBtn.hidden = false;
        contentInput.focus();
      });
    });

    qsa('[data-nb-delete]', appRoot).forEach((btn) => {
      btn.addEventListener('click', async () => {
        const experimentId = btn.getAttribute('data-nb-delete');
        await storageService.deleteNote(experimentId).catch(() => {});
        renderApp();
      });
    });
  }
}

async function renderApp() {
  if (isFullScreenRoute(currentRoute)) {
    appRoot.innerHTML = renderRoute(currentRoute, { onboardingStep });
    bindEvents();
    if (currentRoute.name === 'splash') {
      scheduleSplashTransition();
    }
    return;
  }

  const [summary, notes, quizScores, profile] = await Promise.all([
    progressService.getSummary(experiments.length),
    storageService.getAllNotes().catch(() => []),
    storageService.getAllQuizScores().catch(() => []),
    storageService.getProfile().catch(() => null)
  ]);
  const navRoute = getNavRoute(currentRoute);

  appRoot.innerHTML = `
    <div class="app-shell">
      ${renderHeader(navRoute)}
      <main class="app-content">
        ${renderRoute(currentRoute, {
          category: activeCategory,
          difficulty: activeDifficulty,
          searchQuery,
          quizCategory,
          quizAnswers,
          quizScores,
          profile,
          summary,
          notes,
          notesCount: notes.length,
          onboardingStep
        })}
      </main>
      ${renderBottomNav(navRoute)}
    </div>
  `;

  bindEvents();

  if (currentRoute.name === 'experiment' && currentRoute.param) {
    if (currentRoute.param === 'electrical-circuits') {
      mountCircuitSimulator(appRoot);
    }
    if (currentRoute.param === 'chemical-reactions') {
      mountReactionSimulator(appRoot);
    }
    if (currentRoute.param === 'plant-growth') {
      mountPlantSimulator(appRoot);
    }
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
