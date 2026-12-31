const STAGES = [
  { name: 'Seed', minHeight: 0, msg: 'A dormant seed sits in the soil. Give it water and sunlight to sprout!' },
  { name: 'Sprout', minHeight: 20, msg: 'The seed coat opened and a tiny green sprout is pushing upward.' },
  { name: 'Seedling', minHeight: 45, msg: 'First true leaves have unfolded to catch sunlight for photosynthesis.' },
  { name: 'Young Plant', minHeight: 72, msg: 'The stem is growing taller and stronger with healthy side leaves.' },
  { name: 'Mature Plant', minHeight: 96, msg: 'Full growth achieved! Your healthy plant has blossomed into a bright flower.' }
];

function getStage(progress) {
  for (let i = STAGES.length - 1; i >= 0; i -= 1) {
    if (progress >= STAGES[i].minHeight) return { index: i, ...STAGES[i] };
  }
  return { index: 0, ...STAGES[0] };
}

const SOIL_TYPES = {
  loamy: { label: 'Loamy Soil (Balanced)', bonus: 4, note: 'Rich loamy soil holds moisture and air evenly.' },
  sandy: { label: 'Sandy Soil (Fast Drain)', bonus: -2, note: 'Sandy soil drains quickly — keep water higher.' },
  clay: { label: 'Clay Soil (Heavy)', bonus: 0, note: 'Clay soil retains water — avoid overwatering.' }
};

function evaluateConditions(water, sun, soilKey = 'loamy') {
  const soil = SOIL_TYPES[soilKey] || SOIL_TYPES.loamy;
  if (water < 25 && sun < 25) return { status: 'Dry & Dark', delta: 2, tip: `Add both water and sunlight so the plant can grow. ${soil.note}` };
  if (water < 25) return { status: 'Needs Water', delta: 4, tip: `Soil is too dry! Increase water to help transport nutrients. ${soil.note}` };
  if (sun < 25) return { status: 'Needs Sunlight', delta: 5, tip: `Low light slows photosynthesis. Increase sunlight! ${soil.note}` };
  if (water > 88) return { status: 'Overwatered', delta: 6, tip: `Slightly too much water — balance water between 40% and 80% for best growth. ${soil.note}` };
  return { status: 'Thriving', delta: Math.max(8, 20 + soil.bonus), tip: `Great balance! Sunlight + water powers strong, healthy growth. ${soil.note}` };
}

export function renderPlantSimulator() {
  return `
    <article class="card accent-indigo simulator-card" data-simulator="plant-growth">
      <div class="experiment-card__head">
        <h3>Plant Growth Simulator</h3>
        <span class="status-pill" data-plant-stage>Seed</span>
      </div>
      <p class="muted" data-plant-tip aria-live="polite">
        Adjust sunlight and water, then advance days to watch your plant grow from seed to bloom!
      </p>

      <div class="circuit-board plant-scene">
        <svg class="plant-svg" viewBox="0 0 320 220" role="img" aria-label="Animated plant growth simulation">
          <!-- Sky sun -->
          <g data-plant-sun transform="translate(260, 44)">
            <circle r="22" fill="#facc15" opacity="0.9" />
            <circle r="30" fill="#fef08a" opacity="0.35" />
          </g>

          <!-- Soil pot -->
          <rect x="112" y="168" width="96" height="40" rx="8" fill="#6366f1" />
          <rect x="104" y="160" width="112" height="14" rx="6" fill="#4f46e5" />
          <ellipse cx="160" cy="166" rx="46" ry="7" fill="#78350f" />

          <!-- Seed -->
          <ellipse data-plant-seed cx="160" cy="164" rx="9" ry="6" fill="#d97706" />

          <!-- Stem -->
          <path
            class="plant-stem"
            data-plant-stem
            d="M160 164 L160 164"
            stroke="#16a34a"
            stroke-width="6"
            stroke-linecap="round"
            fill="none"
          />

          <!-- Leaves -->
          <g class="plant-part" data-plant-leaf-1 opacity="0">
            <path d="M160 138 Q132 134 128 118 Q146 116 160 132 Z" fill="#22c55e" />
          </g>
          <g class="plant-part" data-plant-leaf-2 opacity="0">
            <path d="M160 130 Q188 126 192 110 Q174 108 160 124 Z" fill="#16a34a" />
          </g>
          <g class="plant-part" data-plant-leaf-3 opacity="0">
            <path d="M160 104 Q126 98 120 82 Q144 80 160 98 Z" fill="#22c55e" />
          </g>
          <g class="plant-part" data-plant-leaf-4 opacity="0">
            <path d="M160 98 Q194 92 200 76 Q176 74 160 92 Z" fill="#16a34a" />
          </g>

          <!-- Flower bloom (Mature stage) -->
          <g class="plant-part" data-plant-flower transform="translate(160, 60)" opacity="0">
            <circle cx="0" cy="-14" r="9" fill="#c084fc" />
            <circle cx="13" cy="-4" r="9" fill="#a855f7" />
            <circle cx="8" cy="11" r="9" fill="#c084fc" />
            <circle cx="-8" cy="11" r="9" fill="#a855f7" />
            <circle cx="-13" cy="-4" r="9" fill="#c084fc" />
            <circle cx="0" cy="0" r="8" fill="#facc15" />
          </g>
        </svg>
      </div>

      <div class="sim-metrics">
        <div class="sim-metric">
          <span class="muted">Day</span>
          <strong data-plant-day>0</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Growth</span>
          <strong data-plant-pct>0%</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Health</span>
          <strong data-plant-health>Ready</strong>
        </div>
      </div>

      <div class="plant-sliders">
        <label class="rx-field">
          <span class="muted">Water: <strong data-water-val>60%</strong></span>
          <input type="range" min="0" max="100" value="60" data-plant-water />
        </label>
        <label class="rx-field">
          <span class="muted">Sunlight: <strong data-sun-val>70%</strong></span>
          <input type="range" min="0" max="100" value="70" data-plant-sun />
        </label>
        <label class="rx-field">
          <span class="muted">Soil Type</span>
          <select class="rx-select" data-plant-soil>
            <option value="loamy">Loamy Soil (Balanced)</option>
            <option value="sandy">Sandy Soil (Fast Drain)</option>
            <option value="clay">Clay Soil (Heavy)</option>
          </select>
        </label>
      </div>

      <div class="action-row">
        <button type="button" class="btn btn--sm" data-plant-action="next-day">Next Day (+1)</button>
        <button type="button" class="btn btn--secondary btn--sm" data-plant-action="auto-grow">Grow to Bloom</button>
        <button type="button" class="btn btn--ghost btn--sm" data-plant-action="reset">Reset</button>
      </div>
    </article>
  `;
}

export function mountPlantSimulator(root) {
  const container = root.querySelector('[data-simulator="plant-growth"]');
  if (!container) return;

  const waterInput = container.querySelector('[data-plant-water]');
  const sunInput = container.querySelector('[data-plant-sun]');
  const soilSelect = container.querySelector('[data-plant-soil]');
  const waterVal = container.querySelector('[data-water-val]');
  const sunVal = container.querySelector('[data-sun-val]');

  const stageEl = container.querySelector('[data-plant-stage]');
  const tipEl = container.querySelector('[data-plant-tip]');
  const dayEl = container.querySelector('[data-plant-day]');
  const pctEl = container.querySelector('[data-plant-pct]');
  const healthEl = container.querySelector('[data-plant-health]');

  const sunGroup = container.querySelector('[data-plant-sun]');
  const seedEl = container.querySelector('[data-plant-seed]');
  const stemEl = container.querySelector('[data-plant-stem]');
  const leaf1 = container.querySelector('[data-plant-leaf-1]');
  const leaf2 = container.querySelector('[data-plant-leaf-2]');
  const leaf3 = container.querySelector('[data-plant-leaf-3]');
  const leaf4 = container.querySelector('[data-plant-leaf-4]');
  const flower = container.querySelector('[data-plant-flower]');

  let day = 0;
  let growth = 0;
  let autoTimer = null;

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function updateUI() {
    const water = Number(waterInput.value);
    const sun = Number(sunInput.value);
    waterVal.textContent = `${water}%`;
    sunVal.textContent = `${sun}%`;

    const cond = evaluateConditions(water, sun, soilSelect.value);
    const stage = getStage(growth);

    stageEl.textContent = stage.name;
    stageEl.classList.toggle('status-pill--active', growth >= 96);
    dayEl.textContent = String(day);
    pctEl.textContent = `${Math.round(growth)}%`;
    healthEl.textContent = cond.status;
    tipEl.textContent = `${stage.msg} ${cond.tip}`;

    sunGroup.style.opacity = String(0.2 + (sun / 100) * 0.8);
    seedEl.setAttribute('opacity', growth < 20 ? '1' : '0.25');

    const stemHeight = (growth / 100) * 104;
    const stemTop = 164 - stemHeight;
    stemEl.setAttribute('d', `M160 164 L160 ${stemTop.toFixed(1)}`);

    leaf1.setAttribute('opacity', growth >= 22 ? '1' : '0');
    leaf2.setAttribute('opacity', growth >= 38 ? '1' : '0');
    leaf3.setAttribute('opacity', growth >= 58 ? '1' : '0');
    leaf4.setAttribute('opacity', growth >= 74 ? '1' : '0');
    flower.setAttribute('opacity', growth >= 96 ? '1' : '0');
  }

  function stepDay() {
    if (growth >= 100) {
      stopAuto();
      return;
    }
    const cond = evaluateConditions(Number(waterInput.value), Number(sunInput.value), soilSelect.value);
    day += 1;
    growth = Math.min(100, growth + cond.delta);
    updateUI();
  }

  waterInput.addEventListener('input', updateUI);
  sunInput.addEventListener('input', updateUI);
  soilSelect.addEventListener('change', updateUI);

  container.querySelector('[data-plant-action="next-day"]').addEventListener('click', stepDay);

  container.querySelector('[data-plant-action="auto-grow"]').addEventListener('click', () => {
    stopAuto();
    autoTimer = setInterval(() => {
      stepDay();
      if (growth >= 100) stopAuto();
    }, 360);
  });

  container.querySelector('[data-plant-action="reset"]').addEventListener('click', () => {
    stopAuto();
    day = 0;
    growth = 0;
    waterInput.value = '60';
    sunInput.value = '70';
    soilSelect.value = 'loamy';
    updateUI();
  });

  updateUI();
}
