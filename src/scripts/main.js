import '../styles/main.css';
import '../styles/components.css';
import { renderHeader } from '../components/header.js';
import { renderBottomNav } from '../components/bottomNav.js';
import { getInitialRoute, renderRoute } from './router.js';

const appRoot = document.querySelector('#app');
let currentRoute = getInitialRoute();

function renderApp() {
  appRoot.innerHTML = `
    <div class="app-shell">
      ${renderHeader()}
      <main class="app-content">
        ${renderRoute(currentRoute)}
      </main>
      ${renderBottomNav(currentRoute)}
    </div>
  `;

  appRoot.querySelectorAll('[data-route]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetRoute = el.getAttribute('data-route');
      if (targetRoute && targetRoute !== currentRoute) {
        currentRoute = targetRoute;
        window.location.hash = targetRoute;
        renderApp();
      }
    });
  });
}

window.addEventListener('hashchange', () => {
  const nextRoute = getInitialRoute();
  if (nextRoute !== currentRoute) {
    currentRoute = nextRoute;
    renderApp();
  }
});

renderApp();
