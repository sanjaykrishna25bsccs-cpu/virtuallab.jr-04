import { renderHomeScreen } from '../screens/homeScreen.js';
import { renderLabsScreen } from '../screens/labsScreen.js';
import { renderProgressScreen } from '../screens/progressScreen.js';
import { renderExperimentScreen } from '../screens/experimentScreen.js';

const STATIC_ROUTES = new Set(['home', 'labs', 'progress']);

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
  return route.name === 'experiment' ? 'labs' : route.name;
}

export function renderRoute(route, context = {}) {
  switch (route.name) {
    case 'labs':
      return renderLabsScreen(context);
    case 'progress':
      return renderProgressScreen(context);
    case 'experiment':
      return renderExperimentScreen(route.param);
    case 'home':
    default:
      return renderHomeScreen(context);
  }
}
