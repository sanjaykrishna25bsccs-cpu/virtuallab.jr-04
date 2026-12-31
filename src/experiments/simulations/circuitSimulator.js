const INITIAL_STATE = {
  batteryConnected: true,
  wiresConnected: true,
  bulbConnected: true,
  switchClosed: false,
  voltage: 9,
  circuitMode: 'series'
};

const CIRCUIT_MODES = {
  series: { label: 'Series (1 Bulb)', resistance: 18 },
  parallel: { label: 'Parallel (Bright)', resistance: 12 },
  resistor: { label: 'With Resistor (Dim)', resistance: 36 }
};

export function renderCircuitSimulator() {
  return `
    <article class="card accent-blue simulator-card" data-simulator="electrical-circuits">
      <div class="experiment-card__head">
        <h3>Interactive Circuit Simulator</h3>
        <span class="status-pill" data-circuit-badge>OPEN CIRCUIT</span>
      </div>
      <p class="muted" data-circuit-message aria-live="polite">
        Toggle the switch or connect/disconnect components to see how current flows.
      </p>

      <div class="circuit-board">
        <svg class="circuit-svg" viewBox="0 0 420 220" role="img" aria-label="Interactive electrical circuit diagram">
          <!-- Wire loop (top, right, bottom, left) -->
          <path class="circuit-wire" data-wire-path="1" d="M75 110 L75 45 L170 45" />
          <path class="circuit-wire" data-wire-path="2" d="M250 45 L345 45 L345 110" />
          <path class="circuit-wire" data-wire-path="3" d="M345 110 L345 175 L245 175" />
          <path class="circuit-wire" data-wire-path="4" d="M175 175 L75 175 L75 110" />

          <!-- Animated current dots (visible only when closed) -->
          <path class="circuit-flow" data-circuit-flow d="M75 110 L75 45 L345 45 L345 175 L75 175 Z" />

          <!-- Battery (left) -->
          <g class="circuit-part" data-part="battery" transform="translate(45, 78)">
            <rect x="0" y="0" width="60" height="64" rx="10" fill="#1e3a8a" />
            <rect x="20" y="-8" width="20" height="8" rx="3" fill="#64748b" />
            <text x="30" y="25" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">9V</text>
            <text x="30" y="42" text-anchor="middle" fill="#93c5fd" font-size="10" font-weight="700">+ / −</text>
          </g>

          <!-- Switch (top center) -->
          <g class="circuit-part" data-part="switch" transform="translate(170, 28)">
            <rect x="-8" y="0" width="96" height="34" rx="10" fill="#ffffff" stroke="#c7d2fe" stroke-width="2" />
            <circle cx="8" cy="17" r="5" fill="#2563eb" />
            <circle cx="72" cy="17" r="5" fill="#2563eb" />
            <line
              class="circuit-switch-arm"
              data-switch-arm
              x1="8"
              y1="17"
              x2="68"
              y2="-6"
              stroke="#7c3aed"
              stroke-width="4"
              stroke-linecap="round"
            />
          </g>

          <!-- Bulb (right) -->
          <g class="circuit-part" data-part="bulb" transform="translate(315, 72)">
            <circle class="circuit-bulb-halo" data-bulb-halo cx="30" cy="30" r="34" fill="#fde047" opacity="0" />
            <circle class="circuit-bulb-glass" data-bulb-glass cx="30" cy="30" r="24" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.5" />
            <path d="M22 36 Q30 18 38 36" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" data-bulb-filament />
            <rect x="21" y="52" width="18" height="14" rx="4" fill="#475569" />
          </g>

          <!-- Labels -->
          <text x="75" y="200" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Battery</text>
          <text x="210" y="18" text-anchor="middle" fill="#5b21b6" font-size="11" font-weight="700">Switch</text>
          <text x="345" y="200" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Light Bulb</text>
          <text x="210" y="198" text-anchor="middle" fill="#475569" font-size="11" font-weight="600">Insulated Wires</text>
        </svg>
      </div>

      <div class="sim-metrics">
        <div class="sim-metric">
          <span class="muted">State</span>
          <strong data-metric-state>Open</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Voltage</span>
          <strong data-metric-voltage>0V</strong>
        </div>
        <div class="sim-metric">
          <span class="muted">Bulb</span>
          <strong data-metric-bulb>OFF</strong>
        </div>
      </div>

      <div class="sim-controls">
        <button type="button" class="chip" data-toggle="batteryConnected">Battery: ON</button>
        <button type="button" class="chip" data-toggle="wiresConnected">Wires: ON</button>
        <button type="button" class="chip" data-toggle="bulbConnected">Bulb: ON</button>
        <button type="button" class="btn btn--sm" data-toggle="switchClosed">Close Switch</button>
      </div>

      <div class="plant-sliders">
        <label class="rx-field">
          <span class="muted">Voltage: <strong data-voltage-val>9V</strong></span>
          <input type="range" min="3" max="12" step="1" value="9" data-circuit-voltage />
        </label>
        <label class="rx-field">
          <span class="muted">Circuit Mode</span>
          <select class="rx-select" data-circuit-mode>
            <option value="series">Series (1 Bulb)</option>
            <option value="parallel">Parallel (Bright)</option>
            <option value="resistor">With Resistor (Dim)</option>
          </select>
        </label>
      </div>

      <div class="action-row">
        <button type="button" class="btn btn--secondary btn--sm" data-sim-action="connect-all">
          Connect &amp; Light Bulb
        </button>
        <button type="button" class="btn btn--ghost btn--sm" data-sim-action="reset">
          Reset Circuit
        </button>
      </div>
    </article>
  `;
}

export function mountCircuitSimulator(root) {
  const container = root.querySelector('[data-simulator="electrical-circuits"]');
  if (!container) return;

  const state = { ...INITIAL_STATE };

  const badgeEl = container.querySelector('[data-circuit-badge]');
  const messageEl = container.querySelector('[data-circuit-message]');
  const metricState = container.querySelector('[data-metric-state]');
  const metricVoltage = container.querySelector('[data-metric-voltage]');
  const metricBulb = container.querySelector('[data-metric-bulb]');
  const flowPath = container.querySelector('[data-circuit-flow]');
  const switchArm = container.querySelector('[data-switch-arm]');
  const bulbHalo = container.querySelector('[data-bulb-halo]');
  const bulbGlass = container.querySelector('[data-bulb-glass]');
  const bulbFilament = container.querySelector('[data-bulb-filament]');
  const wirePaths = [...container.querySelectorAll('[data-wire-path]')];
  const batteryGroup = container.querySelector('[data-part="battery"]');
  const bulbGroup = container.querySelector('[data-part="bulb"]');
  const voltageSlider = container.querySelector('[data-circuit-voltage]');
  const voltageVal = container.querySelector('[data-voltage-val]');
  const modeSelect = container.querySelector('[data-circuit-mode]');

  const toggleBtns = [...container.querySelectorAll('[data-toggle]')];

  function getStatusMessage(isClosed, currentMa) {
    if (isClosed) {
      const mode = CIRCUIT_MODES[state.circuitMode] || CIRCUIT_MODES.series;
      return `Closed circuit (${mode.label})! Current is flowing at ~${currentMa} mA with ${state.voltage}V.`;
    }
    if (!state.batteryConnected) return 'Open circuit: Battery is disconnected — no voltage source available.';
    if (!state.wiresConnected) return 'Open circuit: Wires are disconnected — the current path is broken.';
    if (!state.bulbConnected) return 'Open circuit: Light bulb is removed from the socket.';
    return 'Open circuit: The switch is open. Close the switch to complete the loop!';
  }

  function updateUI() {
    const isClosed =
      state.batteryConnected &&
      state.wiresConnected &&
      state.bulbConnected &&
      state.switchClosed;

    const mode = CIRCUIT_MODES[state.circuitMode] || CIRCUIT_MODES.series;
    const currentMa = isClosed ? Math.round((state.voltage / mode.resistance) * 1000) : 0;
    const brightness = isClosed ? Math.min(0.85, 0.25 + (currentMa / 900) * 0.6) : 0;

    voltageVal.textContent = `${state.voltage}V`;
    voltageSlider.value = String(state.voltage);
    modeSelect.value = state.circuitMode;

    badgeEl.textContent = isClosed ? 'CLOSED CIRCUIT' : 'OPEN CIRCUIT';
    badgeEl.classList.toggle('status-pill--active', isClosed);
    messageEl.textContent = getStatusMessage(isClosed, currentMa);

    metricState.textContent = isClosed ? 'Closed' : 'Open';
    metricVoltage.textContent = isClosed ? `${state.voltage}V (${currentMa}mA)` : '0V';
    metricBulb.textContent = isClosed ? 'ON 💡' : 'OFF';

    wirePaths.forEach((p) => {
      p.classList.toggle('circuit-wire--disconnected', !state.wiresConnected);
      p.classList.toggle('circuit-wire--live', isClosed);
    });

    flowPath.classList.toggle('circuit-flow--active', isClosed);
    switchArm.setAttribute('y2', state.switchClosed ? '17' : '-6');
    batteryGroup.style.opacity = state.batteryConnected ? '1' : '0.35';
    bulbGroup.style.opacity = state.bulbConnected ? '1' : '0.35';

    bulbHalo.setAttribute('opacity', brightness.toFixed(2));
    bulbGlass.setAttribute('fill', isClosed ? '#fef08a' : '#e2e8f0');
    bulbGlass.setAttribute('stroke', isClosed ? '#eab308' : '#94a3b8');
    bulbFilament.setAttribute('stroke', isClosed ? '#b45309' : '#64748b');

    toggleBtns.forEach((btn) => {
      const key = btn.getAttribute('data-toggle');
      if (key === 'switchClosed') {
        btn.textContent = state.switchClosed ? 'Open Switch' : 'Close Switch';
      } else {
        const label = key.replace('Connected', '');
        const niceLabel = label.charAt(0).toUpperCase() + label.slice(1);
        btn.textContent = `${niceLabel}: ${state[key] ? 'ON' : 'OFF'}`;
        btn.classList.toggle('chip--active', state[key]);
      }
    });
  }

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle');
      state[key] = !state[key];
      updateUI();
    });
  });

  voltageSlider.addEventListener('input', () => {
    state.voltage = Number(voltageSlider.value);
    updateUI();
  });

  modeSelect.addEventListener('change', () => {
    state.circuitMode = modeSelect.value;
    updateUI();
  });

  container.querySelector('[data-sim-action="connect-all"]').addEventListener('click', () => {
    state.batteryConnected = true;
    state.wiresConnected = true;
    state.bulbConnected = true;
    state.switchClosed = true;
    updateUI();
  });

  container.querySelector('[data-sim-action="reset"]').addEventListener('click', () => {
    Object.assign(state, INITIAL_STATE);
    updateUI();
  });

  updateUI();
}
