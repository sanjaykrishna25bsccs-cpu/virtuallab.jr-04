import logoUrl from '../assets/logo.svg';
import { renderTopNav } from './bottomNav.js';

export function renderHeader(activeRoute = 'home') {
  return `
    <header class="app-header">
      <div class="app-header__inner">
        <div class="app-header__brand">
          <img class="app-header__logo" src="${logoUrl}" alt="VIRTUALLAB.JR logo" />
          <div>
            <h1 class="app-header__title">VIRTUALLAB.JR</h1>
            <p class="app-header__tagline">Explore Science. Learn by Doing</p>
          </div>
        </div>
        ${renderTopNav(activeRoute)}
      </div>
    </header>
  `;
}
