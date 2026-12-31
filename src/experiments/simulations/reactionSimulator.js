const MATERIALS = [
  { id: 'baking-soda', label: 'Baking Soda (Base)', color: '#e2e8f0' },
  { id: 'vinegar', label: 'Vinegar (Acid)', color: '#fef9c3' },
  { id: 'lemon-juice', label: 'Lemon Juice (Acid)', color: '#fde68a' },
  { id: 'cabbage-indicator', label: 'Red Cabbage Indicator', color: '#a855f7' },
  { id: 'water', label: 'Pure Water (Neutral)', color: '#bfdbfe' }
];

function evaluateReaction(matA, matB) {
  const pair = [matA, matB].sort().join('+');

  if (pair === 'baking-soda+vinegar') {
    return {
      title: 'Acid-Base Fizz Reaction!',
      type: 'Acid-Base',
      temp: 'Slightly Cool',
      fizz: true,
      color: '#e0f2fe',
      observation: 'Rapid white bubbles rise and fizz immediately as the two materials mix.',
      explanation:
        'Vinegar (acetic acid) reacts with baking soda (sodium bicarbonate) to produce carbon dioxide (CO₂) gas, water, and a safe salt. The gas forms the fizzing bubbles!'
    };
  }

  if (pair === 'baking-soda+lemon-juice') {
    return {
      title: 'Citrus Fizz Reaction!',
      type: 'Acid-Base',
      temp: 'Slightly Cool',
      fizz: true,
      color: '#fef08a',
      observation: 'Foamy yellow bubbles form quickly and gently overflow the liquid surface.',
      explanation:
        'Citric acid in lemon juice reacts with basic baking soda to release carbon dioxide (CO₂) gas, just like vinegar—demonstrating a classic acid-base reaction.'
    };
  }

  if (pair === 'cabbage-indicator+vinegar' || pair === 'cabbage-indicator+lemon-juice') {
    return {
      title: 'Acid Indicator Color Shift!',
      type: 'pH Color Change',
      temp: 'Room Temp',
      fizz: false,
      color: '#fb7185',
      observation: 'The purple indicator turns a bright pink-red color within seconds.',
      explanation:
        'Red cabbage contains a natural pigment called anthocyanin. In acidic solutions (like vinegar or lemon juice), anthocyanin shifts shape and reflects pink-red light!'
    };
  }

  if (pair === 'baking-soda+cabbage-indicator') {
    return {
      title: 'Base Indicator Color Shift!',
      type: 'pH Color Change',
      temp: 'Room Temp',
      fizz: false,
      color: '#2dd4bf',
      observation: 'The purple indicator smoothly transforms into a teal-blue solution.',
      explanation:
        'Baking soda is a mild base. When added to anthocyanin pigment in red cabbage juice, the higher pH causes the pigment to turn blue-green!'
    };
  }

  if (pair === 'cabbage-indicator+water') {
    return {
      title: 'Neutral Indicator Test',
      type: 'Neutral Check',
      temp: 'Room Temp',
      fizz: false,
      color: '#c084fc',
      observation: 'The solution stays a steady lavender-purple color with no bubbles.',
      explanation:
        'Pure water is neutral (pH 7), so red cabbage indicator remains purple—making it a great control sample to compare against acids and bases.'
    };
  }

  if (pair === 'baking-soda+water') {
    return {
      title: 'Safe Dissolution',
      type: 'Physical Mix',
      temp: 'Room Temp',
      fizz: false,
      color: '#e0e7ff',
      observation: 'The powder disperses into a slightly cloudy liquid with no fizzing or heat.',
      explanation:
        'Baking soda dissolves in water without undergoing a chemical reaction. It forms a mildly basic solution ready for indicator or acid tests.'
    };
  }

  if (matA === matB) {
    return {
      title: 'Same Material Selected',
      type: 'No Change',
      temp: 'Room Temp',
      fizz: false,
      color: MATERIALS.find((m) => m.id === matA)?.color || '#bfdbfe',
      observation: 'Combining identical substances produces no chemical change.',
      explanation:
        'A chemical reaction requires different reactants that can rearrange atoms to form new products. Try choosing two different materials!'
    };
  }

  return {
    title: 'Gentle Mixture',
    type: 'No Reaction',
    temp: 'Room Temp',
    fizz: false,
    color: '#dbeafe',
    observation: 'The liquids blend smoothly without color shift, bubbles, or odor.',
    explanation:
      'Both materials stay chemically unchanged when mixed. Try pairing an acid (vinegar/lemon juice) with baking soda or red cabbage indicator!'
  };
}

export function renderReactionSimulator() {
  const optionsHtml = MATERIALS.map(
    (m) => `<option value="${m.id}">${m.label}</option>`
  ).join('');

  return `
    <article class="card accent-purple simulator-card" data-simulator="chemical-reactions">
      <div class="experiment-card__head">
        <h3>Safe Virtual Reaction Lab</h3>
        <span class="status-pill" data-rx-badge>Ready to Mix</span>
      </div>
      <p class="muted">
        Select two safe household materials and mix them in the beaker to observe chemical clues.
      </p>

      <div class="rx-selectors">
        <label class="rx-field">
          <span class="muted">Material A</span>
          <select class="rx-select" data-rx-a>${optionsHtml}</select>
        </label>
        <label class="rx-field">
          <span class="muted">Material B</span>
          <select class="rx-select" data-rx-b>${optionsHtml}</select>
        </label>
      </div>

      <div class="plant-sliders">
        <label class="rx-field">
          <span class="muted">Temperature: <strong data-rx-temp-val>25°C</strong></span>
          <input type="range" min="10" max="80" value="25" data-rx-temp-slider />
        </label>
      </div>

      <div class="circuit-board">
        <svg class="rx-beaker-svg" viewBox="0 0 260 200" role="img" aria-label="Animated reaction beaker">
          <!-- Bubbles (shown when fizz is true) -->
          <g class="rx-bubbles" data-rx-bubbles opacity="0">
            <circle cx="95" cy="130" r="6" fill="#ffffff" opacity="0.85" />
            <circle cx="122" cy="145" r="8" fill="#ffffff" opacity="0.75" />
            <circle cx="148" cy="128" r="5" fill="#ffffff" opacity="0.85" />
            <circle cx="164" cy="142" r="7" fill="#ffffff" opacity="0.7" />
            <circle cx="132" cy="112" r="5" fill="#ffffff" opacity="0.8" />
          </g>

          <!-- Liquid -->
          <rect
            class="rx-liquid"
            data-rx-liquid
            x="66"
            y="95"
            width="128"
            height="72"
            rx="10"
            fill="#dbeafe"
          />

          <!-- Beaker outline -->
          <path
            d="M58 36 L66 160 Q66 172 78 172 L182 172 Q194 172 194 160 L202 36"
            fill="none"
            stroke="#1e3a8a"
            stroke-width="4"
            stroke-linecap="round"
          />
          <line x1="50" y1="36" x2="210" y2="36" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round" />

          <!-- Graduations -->
          <line x1="74" y1="78" x2="90" y2="78" stroke="#64748b" stroke-width="2" />
          <line x1="76" y1="112" x2="94" y2="112" stroke="#64748b" stroke-width="2" />
          <line x1="78" y1="146" x2="92" y2="146" stroke="#64748b" stroke-width="2" />
        </svg>
      </div>

      <div class="action-row">
        <button type="button" class="btn btn--sm" data-rx-action="mix">Mix Materials</button>
        <button type="button" class="btn btn--ghost btn--sm" data-rx-action="reset">Reset Beaker</button>
      </div>

      <div class="sim-metrics">
        <div class="sim-metric">
          <span class="muted">Type</span>
          <strong data-rx-type>—</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Temp</span>
          <strong data-rx-temp>Room Temp</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Gas / Fizz</span>
          <strong data-rx-gas>None</strong>
        </div>
      </div>

      <div class="rx-report" data-rx-report hidden>
        <h4 data-rx-title></h4>
        <p><strong>Observation:</strong> <span data-rx-observation></span></p>
        <p><strong>Scientific Explanation:</strong> <span data-rx-explanation></span></p>
      </div>
    </article>
  `;
}

export function mountReactionSimulator(root) {
  const container = root.querySelector('[data-simulator="chemical-reactions"]');
  if (!container) return;

  const selectA = container.querySelector('[data-rx-a]');
  const selectB = container.querySelector('[data-rx-b]');
  const tempSlider = container.querySelector('[data-rx-temp-slider]');
  const tempVal = container.querySelector('[data-rx-temp-val]');
  const liquid = container.querySelector('[data-rx-liquid]');
  const bubbles = container.querySelector('[data-rx-bubbles]');
  const badge = container.querySelector('[data-rx-badge]');
  const typeEl = container.querySelector('[data-rx-type]');
  const tempEl = container.querySelector('[data-rx-temp]');
  const gasEl = container.querySelector('[data-rx-gas]');
  const report = container.querySelector('[data-rx-report]');
  const titleEl = container.querySelector('[data-rx-title]');
  const obsEl = container.querySelector('[data-rx-observation]');
  const expEl = container.querySelector('[data-rx-explanation]');

  // Default to a fun pair: Baking Soda + Vinegar
  selectA.value = 'baking-soda';
  selectB.value = 'vinegar';

  tempSlider.addEventListener('input', () => {
    tempVal.textContent = `${tempSlider.value}°C`;
  });

  function resetBeaker() {
    tempSlider.value = '25';
    tempVal.textContent = '25°C';
    liquid.setAttribute('fill', '#dbeafe');
    bubbles.classList.remove('rx-bubbles--active');
    bubbles.setAttribute('opacity', '0');
    badge.textContent = 'Ready to Mix';
    badge.classList.remove('status-pill--active');
    typeEl.textContent = '—';
    tempEl.textContent = '25°C';
    gasEl.textContent = 'None';
    report.hidden = true;
  }

  container.querySelector('[data-rx-action="mix"]').addEventListener('click', () => {
    const tempC = Number(tempSlider.value);
    const result = evaluateReaction(selectA.value, selectB.value);
    const speedNote =
      tempC >= 50
        ? ` Warm temperature (${tempC}°C) speeds up particle collisions!`
        : tempC <= 15
          ? ` Cool temperature (${tempC}°C) slows the reaction rate.`
          : '';

    liquid.setAttribute('fill', result.color);
    bubbles.setAttribute('opacity', result.fizz ? '1' : '0');
    bubbles.classList.toggle('rx-bubbles--active', result.fizz);

    badge.textContent = result.type;
    badge.classList.toggle('status-pill--active', result.fizz || result.type === 'pH Color Change');
    typeEl.textContent = result.type;
    tempEl.textContent = `${tempC}°C`;
    gasEl.textContent = result.fizz ? 'Active CO₂' : 'None';

    titleEl.textContent = result.title;
    obsEl.textContent = `${result.observation}${speedNote}`;
    expEl.textContent = result.explanation;
    report.hidden = false;
  });

  container.querySelector('[data-rx-action="reset"]').addEventListener('click', () => {
    selectA.value = 'baking-soda';
    selectB.value = 'vinegar';
    resetBeaker();
  });

  resetBeaker();
}
