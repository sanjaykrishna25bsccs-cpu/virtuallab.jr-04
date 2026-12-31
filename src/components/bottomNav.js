import { icon } from '../utils/icons.js';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', shortLabel: 'Home', iconName: 'home' },
  { id: 'labs', label: 'Experiments', shortLabel: 'Labs', iconName: 'labs' },
  { id: 'notebooks', label: 'Lab Notebooks', shortLabel: 'Notes', iconName: 'note' },
  { id: 'quizzes', label: 'Quizzes', shortLabel: 'Quiz', iconName: 'quiz' },
  { id: 'profile', label: 'Profile', shortLabel: 'Profile', iconName: 'user' }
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
        aria-label="${item.label}"
      >
        <span class="bottom-nav__icon">${icon(item.iconName)}</span>
        <span>${item.shortLabel}</span>
      </button>
    `;
  }).join('');

  return `<nav class="bottom-nav" aria-label="Primary mobile navigation">${buttons}</nav>`;
}

export function renderTopNav(activeRoute) {
  const buttons = NAV_ITEMS.map((item) => {
    const isActive = item.id === activeRoute;
    return `
      <button
        type="button"
        class="top-nav__btn ${isActive ? 'top-nav__btn--active' : ''}"
        data-route="${item.id}"
        aria-current="${isActive ? 'page' : 'false'}"
      >
        <span class="top-nav__icon">${icon(item.iconName)}</span>
        <span>${item.label}</span>
      </button>
    `;
  }).join('');

  return `<nav class="top-nav" aria-label="Primary desktop navigation">${buttons}</nav>`;
}
