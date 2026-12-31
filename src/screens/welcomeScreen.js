import logoUrl from '../assets/logo.svg';
import { icon } from '../utils/icons.js';

export const ONBOARDING_SLIDES = [
  {
    id: 'experiments',
    badge: 'Step 1 of 3 • Experiments',
    title: 'Explore Interactive Experiments',
    description:
      'Dive into safe, hands-on simulations across Physics, Chemistry, Biology, and Earth & Space right from your device.',
    iconName: 'labs',
    accent: 'accent-blue',
    highlights: ['Physics & Chemistry', 'Biology & Space', 'Safe Virtual Lab']
  },
  {
    id: 'notebooks',
    badge: 'Step 2 of 3 • Notebooks',
    title: 'Keep Your Digital Lab Notebook',
    description:
      'Follow clear guided steps and record observations, hypotheses, and findings—saved offline automatically with IndexedDB.',
    iconName: 'note',
    accent: 'accent-purple',
    highlights: ['Guided Steps', 'Offline Notes', 'Always Saved']
  },
  {
    id: 'quizzes',
    badge: 'Step 3 of 3 • Quizzes',
    title: 'Challenge Yourself with Quizzes',
    description:
      'Test what you learned after each experiment, earn progress badges, and watch your science mastery grow over time.',
    iconName: 'trophy',
    accent: 'accent-indigo',
    highlights: ['Quick Checks', 'Instant Feedback', 'Track Progress']
  }
];

export function renderWelcomeScreen(activeStep = 0) {
  const safeIndex = Math.max(0, Math.min(activeStep, ONBOARDING_SLIDES.length - 1));
  const slide = ONBOARDING_SLIDES[safeIndex];
  const isLast = safeIndex === ONBOARDING_SLIDES.length - 1;

  return `
    <section class="onboarding-screen" aria-label="VirtualLab Jr Onboarding">
      <div class="onboarding-screen__top">
        <div class="onboarding-brand">
          <img class="onboarding-brand__logo" src="${logoUrl}" alt="VirtualLab Jr logo" />
          <span class="onboarding-brand__name">VirtualLab Jr</span>
        </div>
        ${
          !isLast
            ? `<button type="button" class="btn btn--ghost btn--sm" data-action="skip-onboarding">Skip</button>`
            : `<span class="onboarding-spacer"></span>`
        }
      </div>

      <article class="onboarding-card ${slide.accent}">
        <div class="onboarding-visual">
          <span class="onboarding-visual__icon">${icon(slide.iconName)}</span>
        </div>
        <span class="badge badge--purple">${slide.badge}</span>
        <h1 class="onboarding-card__title">${slide.title}</h1>
        <p class="onboarding-card__desc muted">${slide.description}</p>
        <div class="onboarding-pills">
          ${slide.highlights.map((item) => `<span class="onboarding-pill">${item}</span>`).join('')}
        </div>
      </article>

      <div class="onboarding-footer">
        <div class="onboarding-dots" role="tablist" aria-label="Onboarding steps">
          ${ONBOARDING_SLIDES.map(
            (s, idx) => `
            <button
              type="button"
              class="onboarding-dot ${idx === safeIndex ? 'onboarding-dot--active' : ''}"
              data-onboarding-step="${idx}"
              role="tab"
              aria-selected="${idx === safeIndex ? 'true' : 'false'}"
              aria-label="Go to step ${idx + 1}: ${s.title}"
            ></button>
          `
          ).join('')}
        </div>

        <div class="onboarding-actions">
          ${
            !isLast
              ? `<button type="button" class="btn btn--lg" data-action="next-onboarding">
                  Next ${icon('arrowRight')}
                </button>`
              : `<button type="button" class="btn btn--lg" data-action="complete-onboarding">
                  Get Started ${icon('sparkles')}
                </button>`
          }
        </div>
      </div>
    </section>
  `;
}
