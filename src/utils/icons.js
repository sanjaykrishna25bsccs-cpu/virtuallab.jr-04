const ICON_PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"/>',
  labs: '<path d="M9 3h6M10 3v5.5L4.8 17.6A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.4L14 8.5V3M7.5 15h9"/>',
  progress: '<path d="M4 19h16M7 16v-5M12 16V7M17 16v-8"/>',
  physics: '<circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>',
  chemistry: '<path d="M9 3h6M10 3v6l-5 8.5A2 2 0 0 0 6.7 20.5h10.6a2 2 0 0 0 1.7-3L14 9V3"/><circle cx="10" cy="16" r="1"/><circle cx="14" cy="15" r="1.2"/>',
  biology: '<path d="M12 21V10M12 10c0-4 3-7 7-7 0 4-3 7-7 7ZM12 13c0-3-2.5-5.5-5.5-5.5C6.5 10.5 9 13 12 13Z"/>',
  space: '<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-24 12 12)"/><circle cx="19" cy="6" r="1"/>',
  sparkles: '<path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3ZM19 16l.8 2 .2.2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
  note: '<path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v5h5M8 13h8M8 17h5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrowRight: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.6 1.3c0 1.7-2.1 2-2.1 3.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>'
};

export function icon(name, className = '') {
  const path = ICON_PATHS[name] || ICON_PATHS.sparkles;
  const cls = className ? `ui-icon ${className}` : 'ui-icon';
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

export function getCategoryIcon(category) {
  switch (category) {
    case 'Physics':
      return 'physics';
    case 'Chemistry':
      return 'chemistry';
    case 'Biology':
      return 'biology';
    case 'Earth & Space':
      return 'space';
    default:
      return 'labs';
  }
}

export function getCategoryAccent(category) {
  switch (category) {
    case 'Physics':
      return 'accent-blue';
    case 'Chemistry':
      return 'accent-purple';
    case 'Biology':
      return 'accent-indigo';
    case 'Earth & Space':
      return 'accent-violet';
    default:
      return 'accent-blue';
  }
}
