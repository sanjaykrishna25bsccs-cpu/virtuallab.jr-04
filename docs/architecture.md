# Architecture — VIRTUALLAB.JR

Modular vanilla JavaScript architecture built with Vite and prepared for Capacitor Android & GitHub Pages.

## Directory Layout (`src/`)

| Folder | Responsibility | Key Files |
| :--- | :--- | :--- |
| `src/components/` | Reusable UI renderers | `header.js`, `bottomNav.js`, `experimentCard.js`, `statCard.js` |
| `src/screens/` | Route-level views | `homeScreen.js`, `labsScreen.js`, `progressScreen.js`, `experimentScreen.js` |
| `src/services/` | Persistence & domain logic | `storageService.js` (IndexedDB), `progressService.js` |
| `src/experiments/` | Experiment registry & lookup helpers | `index.js`, `registry.js`, `modules/*.js` |
| `src/scripts/` | Application bootstrap & routing | `main.js`, `router.js` |
| `src/styles/` | Global tokens & component styles | `main.css`, `components.css` |
| `src/utils/` | Shared pure utilities | `dom.js`, `format.js` |
| `src/assets/` | Static web app assets | `logo.svg` |

## Data Flow

1. `main.js` resolves the current hash route via `router.js` (`home`, `labs`, `progress`, or `experiment/<id>`).
2. `progressService.js` loads summary/progress records from IndexedDB through `storageService.js`.
3. Screens compose reusable components and data from `experiments/index.js`.
4. User actions (category filter, opening a module, marking complete, saving notes) persist locally and re-render cleanly.
