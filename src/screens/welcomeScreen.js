import logoUrl from '../assets/logo.svg';
import { icon } from '../utils/icons.js';

export function renderWelcomeScreen() {
  return `
    <section class="welcome-screen">
      <div class="welcome-screen__hero">
        <img class="welcome-screen__logo" src="${logoUrl}" alt="VirtualLab Jr logo" />
        <span class="badge badge--hero">${icon('sparkles')} Welcome</span>
        <h1>VirtualLab Jr</h1>
        <p class="welcome-screen__tagline">Explore Science. Learn by Doing.</p>
      </div>

      <div class="welcome-screen__features">
        <article class="card accent-blue">
          <span class="icon-bubble">${icon('labs')}</span>
          <h3>Interactive Modules</h3>
          <p class="muted">Explore Physics, Chemistry, Biology, and Earth &amp; Space labs.</p>
        </article>
        <article class="card accent-purple">
          <span class="icon-bubble icon-bubble--purple">${icon('note')}</span>
          <h3>Guided Steps &amp; Notes</h3>
          <p class="muted">Follow clear instructions and save your observations locally.</p>
        </article>
        <article class="card accent-indigo">
          <span class="icon-bubble icon-bubble--indigo">${icon('trophy')}</span>
          <h3>Offline Progress</h3>
          <p class="muted">Track completed experiments anytime with IndexedDB storage.</p>
        </article>
      </div>

      <div class="welcome-screen__actions">
        <button type="button" class="btn btn--lg" data-action="complete-onboarding">
          Start Exploring ${icon('arrowRight')}
        </button>
      </div>
    </section>
  `;
}
