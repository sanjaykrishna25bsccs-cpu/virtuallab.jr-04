import { icon } from '../utils/icons.js';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', iconName: 'home' },
  { id: 'labs', label: 'Labs', iconName: 'labs' },
  { id: 'progress', label: 'Progress', iconName: 'progress' }
];

export function renderBottomNav(activeRoute) {
  const buttons = NAV_ITEMS.map((item) => {
    const isActive = item.id === activeRoute;
    return `
      <button
        type="button"
        class="bottom-nav__btn ${isActive ? 'bottom-nav__btn--active' : ''}"
        data-route="${item.id}"
        aria-current="${isActive ? 'page' : 'false'}"
      >
        <span class="bottom-nav__icon">${icon(item.iconName)}</span>
        <span>${item.label}</span>
      </button>
    `;
  }).join('');

  return `<nav class="bottom-nav" aria-label="Primary navigation">${buttons}</nav>`;
}
