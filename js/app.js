/* ═══════════════════════════════════════════════
   APP — Initialization, global state, tabs
   ═══════════════════════════════════════════════ */

/* ─── Global State ─── */
let conversationHistory = [];
let apiKey = localStorage.getItem('agentix_api_key') || '';

/* ─── API Key ─── */
function saveApiKey() {
  const val = document.getElementById('apiKeyInput').value.trim();
  if (!val) return;
  apiKey = val;
  localStorage.setItem('agentix_api_key', val);
  document.getElementById('apiBar').classList.add('hidden');
  document.getElementById('app').classList.remove('has-api-bar');
}

/* ─── Tab Switching ─── */
function switchTab(name, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + name).classList.add('active');
}

/* ─── Bootstrap ─── */
function init() {
  // Show API key bar if no key stored
  if (!apiKey) {
    document.getElementById('apiBar').classList.remove('hidden');
    document.getElementById('app').classList.add('has-api-bar');
  }

  // Setup modules
  setupInput();   // chat.js
  initVoice();    // voice.js
  renderListings(); // listings.js
  renderFlow();     // flow.js
  renderDashboard(); // dashboard.js
  renderAgents();    // dashboard.js
}

// Launch
document.addEventListener('DOMContentLoaded', init);
