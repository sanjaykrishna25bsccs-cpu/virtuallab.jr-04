import logoUrl from '../assets/logo.svg';

export function renderSplashScreen() {
  return `
    <section class="splash-screen" role="status" aria-label="Loading VirtualLab Jr">
      <div class="splash-screen__orb splash-screen__orb--one" aria-hidden="true"></div>
      <div class="splash-screen__orb splash-screen__orb--two" aria-hidden="true"></div>

      <div class="splash-screen__content">
        <div class="splash-screen__logo-wrap">
          <img class="splash-screen__logo" src="${logoUrl}" alt="VirtualLab Jr logo" />
        </div>
        <h1 class="splash-screen__title">VirtualLab Jr</h1>
        <p class="splash-screen__tagline">Explore Science. Learn by Doing.</p>

        <div class="splash-screen__loader" aria-hidden="true">
          <span class="splash-screen__bar"></span>
        </div>
        <p class="splash-screen__status">Preparing your virtual lab…</p>
      </div>
    </section>
  `;
}
