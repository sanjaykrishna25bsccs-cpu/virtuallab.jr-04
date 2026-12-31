import { escapeHtml } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const QUIZ_ITEMS = [
  {
    id: 'q-gravity',
    category: 'Physics',
    accent: 'accent-blue',
    question: 'On which planet does an object fall the slowest under free gravity?',
    options: ['Earth', 'Moon', 'Jupiter'],
    answer: 'Moon'
  },
  {
    id: 'q-ph',
    category: 'Chemistry',
    accent: 'accent-purple',
    question: 'What pH value represents a neutral liquid like pure water?',
    options: ['pH 3', 'pH 7', 'pH 12'],
    answer: 'pH 7'
  },
  {
    id: 'q-plant',
    category: 'Biology',
    accent: 'accent-indigo',
    question: 'Which two essentials do seedlings need most to grow healthy leaves?',
    options: ['Sunlight & Water', 'Darkness & Salt', 'Ice & Sand'],
    answer: 'Sunlight & Water'
  }
];

export function renderQuizzesScreen() {
  return `
    <h2 class="section-title">Science Quizzes</h2>
    <p class="muted" style="margin-bottom: 14px;">
      Test your science knowledge with quick checks and get instant feedback!
    </p>

    <div class="quiz-list">
      ${QUIZ_ITEMS.map(
        (item, idx) => `
        <article class="card ${item.accent}" data-quiz-card="${escapeHtml(item.id)}">
          <div class="experiment-card__head">
            <span class="badge">${escapeHtml(item.category)} • Question ${idx + 1}</span>
            <span class="status-pill" data-quiz-status="${escapeHtml(item.id)}">Unanswered</span>
          </div>
          <h3>${escapeHtml(item.question)}</h3>
          <div class="quiz-options">
            ${item.options
              .map(
                (opt) => `
              <button
                type="button"
                class="chip quiz-option"
                data-quiz-id="${escapeHtml(item.id)}"
                data-quiz-choice="${escapeHtml(opt)}"
                data-quiz-answer="${escapeHtml(item.answer)}"
              >
                ${escapeHtml(opt)}
              </button>
            `
              )
              .join('')}
          </div>
          <p class="muted" data-quiz-feedback="${escapeHtml(item.id)}" aria-live="polite"></p>
        </article>
      `
      ).join('')}
    </div>

    <article class="card accent-violet" style="margin-top: 16px;">
      <div class="experiment-card__head">
        <span class="icon-bubble icon-bubble--purple">${icon('trophy')}</span>
      </div>
      <h3>Keep Practicing!</h3>
      <p class="muted">Complete more lab modules to unlock deeper science challenges.</p>
      <button type="button" class="btn btn--sm" data-route="labs">Go to Experiments ${icon('arrowRight')}</button>
    </article>
  `;
}
