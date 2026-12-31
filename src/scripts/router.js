import { renderHomeScreen } from '../screens/homeScreen.js';
import { renderLabsScreen } from '../screens/labsScreen.js';
import { renderProgressScreen } from '../screens/progressScreen.js';
import { renderExperimentScreen } from '../screens/experimentScreen.js';
import { renderSplashScreen } from '../screens/splashScreen.js';
import { renderWelcomeScreen } from '../screens/welcomeScreen.js';
import { renderNotebooksScreen } from '../screens/notebooksScreen.js';
import { renderQuizzesScreen } from '../screens/quizzesScreen.js';
import { renderProfileScreen } from '../screens/profileScreen.js';

const STATIC_ROUTES = new Set(['splash', 'welcome', 'home', 'labs', 'notebooks', 'quizzes', 'profile', 'progress']);

export function parseRoute(rawHash = window.location.hash) {
  const cleaned = rawHash.replace(/^#/, '').trim();
  if (!cleaned) return { name: 'home', param: null };

  if (cleaned.startsWith('experiment/')) {
    const id = cleaned.slice('experiment/'.length).trim();
    return id ? { name: 'experiment', param: id } : { name: 'labs', param: null };
  }

  return STATIC_ROUTES.has(cleaned) ? { name: cleaned, param: null } : { name: 'home', param: null };
}

export function getInitialRoute() {
  return parseRoute(window.location.hash);
}

export function getNavRoute(route) {
  if (route.name === 'experiment') return 'labs';
  if (route.name === 'progress') return 'profile';
  return route.name;
}

export function isFullScreenRoute(route) {
  return route.name === 'splash' || route.name === 'welcome';
}

export function renderRoute(route, context = {}) {
  switch (route.name) {
    case 'splash':
      return renderSplashScreen();
    case 'welcome':
      return renderWelcomeScreen(context.onboardingStep ?? 0);
    case 'labs':
      return renderLabsScreen(context);
    case 'notebooks':
      return renderNotebooksScreen(context);
    case 'quizzes':
      return renderQuizzesScreen(context);
    case 'profile':
      return renderProfileScreen(context);
    case 'progress':
      return renderProgressScreen(context);
    case 'experiment':
      return renderExperimentScreen(route.param);
    case 'home':
    default:
      return renderHomeScreen(context);
  }
}
