import { renderHomeScreen } from '../screens/homeScreen.js';
import { renderLabsScreen } from '../screens/labsScreen.js';
import { renderProgressScreen } from '../screens/progressScreen.js';

const ROUTES = {
  home: renderHomeScreen,
  labs: renderLabsScreen,
  progress: renderProgressScreen
};

export function getInitialRoute() {
  const hashRoute = window.location.hash.replace('#', '').trim();
  return ROUTES[hashRoute] ? hashRoute : 'home';
}

export function renderRoute(routeName) {
  const renderer = ROUTES[routeName] || ROUTES.home;
  return renderer();
}
