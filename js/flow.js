/* ═══════════════════════════════════════════════
   FLOW — 10-step conversation progress tracker
   ═══════════════════════════════════════════════ */

let currentStep = 0;

/**
 * Render the flow steps with done/active/idle states
 */
function renderFlow() {
  const container = document.getElementById('flowContainer');

  container.innerHTML = FLOW_STEPS.map((label, i) => {
    const stepNum = i + 1;
    let cls, icon;

    if (stepNum < currentStep) {
      cls = 'done';
      icon = '✓';
    } else if (stepNum === currentStep) {
      cls = 'active';
      icon = stepNum;
    } else {
      cls = 'idle';
      icon = stepNum;
    }

    return `
      <div class="flow-step ${cls}">
        <div class="flow-icon">${icon}</div>
        <div class="flow-label">${label}</div>
      </div>`;
  }).join('');
}
