import { escapeHtml } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

export const QUIZ_ITEMS = [
  {
    id: 'q-circuit-1',
    category: 'Physics',
    accent: 'accent-blue',
    question: 'What is required for an electric bulb to light up in a circuit?',
    options: ['An open switch', 'A complete closed loop', 'Only a wire'],
    answer: 'A complete closed loop',
    explanation: 'Electric current can only flow continuously when the path from the battery through the bulb and back is unbroken (closed).'
  },
  {
    id: 'q-circuit-2',
    category: 'Physics',
    accent: 'accent-blue',
    question: 'What happens to bulb brightness when you add a resistor to the circuit?',
    options: ['It gets brighter', 'It gets dimmer', 'It turns blue'],
    answer: 'It gets dimmer',
    explanation: 'A resistor limits the flow of electric current (measured in mA), reducing power to the bulb so it glows more dimly.'
  },
  {
    id: 'q-chem-1',
    category: 'Chemistry',
    accent: 'accent-purple',
    question: 'What gas creates fizzing bubbles when vinegar mixes with baking soda?',
    options: ['Oxygen (O₂)', 'Carbon dioxide (CO₂)', 'Nitrogen (N₂)'],
    answer: 'Carbon dioxide (CO₂)',
    explanation: 'Acetic acid in vinegar reacts with baking soda (a base) to release carbon dioxide gas bubbles.'
  },
  {
    id: 'q-chem-2',
    category: 'Chemistry',
    accent: 'accent-purple',
    question: 'What color does red cabbage indicator turn in a neutral liquid like pure water?',
    options: ['Bright pink-red', 'Lavender-purple', 'Teal-blue'],
    answer: 'Lavender-purple',
    explanation: 'Anthocyanin pigment stays purple at neutral pH 7, turns pink-red in acids, and shifts teal-blue in bases.'
  },
  {
    id: 'q-bio-1',
    category: 'Biology',
    accent: 'accent-indigo',
    question: 'Which two essentials do seedlings need most to grow healthy leaves?',
    options: ['Sunlight & Water', 'Darkness & Salt', 'Ice & Sand'],
    answer: 'Sunlight & Water',
    explanation: 'Plants use sunlight and water (plus carbon dioxide) for photosynthesis to build energy and grow.'
  },
  {
    id: 'q-bio-2',
    category: 'Biology',
    accent: 'accent-indigo',
    question: 'Which soil type generally holds balanced moisture and air for steady growth?',
    options: ['Loamy soil', 'Dry gravel', 'Pure clay only'],
    answer: 'Loamy soil',
    explanation: 'Loamy soil mixes sand, silt, and clay so roots get both reliable moisture and oxygen.'
  }
];

const QUIZ_CATEGORIES = ['All', 'Physics', 'Chemistry', 'Biology'];

export function renderQuizzesScreen({ quizCategory = 'All', quizAnswers = {} } = {}) {
  const filtered =
    quizCategory === 'All'
      ? QUIZ_ITEMS
      : QUIZ_ITEMS.filter((q) => q.category === quizCategory);

  const answeredCount = filtered.filter((q) => quizAnswers[q.id]).length;
  const correctCount = filtered.filter((q) => quizAnswers[q.id] === q.answer).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return `
    <h2 class="section-title">Science Quizzes</h2>
    <p class="muted" style="margin-bottom: 12px;">
      Test what you learned in Physics, Chemistry, and Biology with instant explanations, scores, and retries.
    </p>

    <div class="filter-row" role="tablist" aria-label="Filter quizzes by category">
      ${QUIZ_CATEGORIES.map((cat) => {
        const isActive = cat === quizCategory;
        return `
          <button
            type="button"
            class="chip ${isActive ? 'chip--active' : ''}"
            data-quiz-category="${escapeHtml(cat)}"
            role="tab"
            aria-selected="${isActive ? 'true' : 'false'}"
          >
            ${escapeHtml(cat)}
          </button>
        `;
      }).join('')}
    </div>

    <article class="card accent-blue" style="margin-bottom: 14px;">
      <div class="sim-metrics">
        <div class="sim-metric">
          <span class="muted">Score</span>
          <strong>${correctCount}/${filtered.length}</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Answered</span>
          <strong>${answeredCount}/${filtered.length}</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Accuracy</span>
          <strong>${accuracy}%</strong>
        </div>
      </div>
      <div class="action-row">
        <button type="button" class="btn btn--secondary btn--sm" data-action="retry-quiz">
          ${icon('sparkles')} Retry Quiz
        </button>
      </div>
    </article>

    <div class="quiz-list">
      ${filtered
        .map((item, idx) => {
          const selected = quizAnswers[item.id] || null;
          const isCorrect = selected === item.answer;

          return `
            <article class="card ${item.accent}" data-quiz-card="${escapeHtml(item.id)}">
              <div class="experiment-card__head">
                <span class="badge">${escapeHtml(item.category)} • Question ${idx + 1}</span>
                <span class="status-pill ${selected && isCorrect ? 'status-pill--active' : ''}">
                  ${!selected ? 'Unanswered' : isCorrect ? 'Correct ✓' : 'Try Again'}
                </span>
              </div>
              <h3>${escapeHtml(item.question)}</h3>
              <div class="quiz-options">
                ${item.options
                  .map((opt) => {
                    const cls =
                      selected === opt
                        ? opt === item.answer
                          ? 'quiz-option--correct'
                          : 'quiz-option--wrong'
                        : '';
                    return `
                      <button
                        type="button"
                        class="chip quiz-option ${cls}"
                        data-quiz-id="${escapeHtml(item.id)}"
                        data-quiz-choice="${escapeHtml(opt)}"
                      >
                        ${escapeHtml(opt)}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${
                selected
                  ? `<p class="muted"><strong>${isCorrect ? 'Explanation:' : 'Hint:'}</strong> ${escapeHtml(item.explanation)}</p>`
                  : ''
              }
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}
