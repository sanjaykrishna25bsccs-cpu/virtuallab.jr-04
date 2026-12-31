import logoUrl from '../assets/logo.svg';

export function renderHeader() {
  return `
    <header class="app-header">
      <div class="app-header__inner">
        <img class="app-header__logo" src="${logoUrl}" alt="VIRTUALLAB.JR logo" />
        <div>
          <h1 class="app-header__title">VIRTUALLAB.JR</h1>
          <p class="app-header__tagline">Explore Science. Learn by Doing</p>
        </div>
      </div>
    </header>
  `;
}
