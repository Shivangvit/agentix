/* ═══════════════════════════════════════════════
   DASHBOARD — Analytics stats & agent cards
   ═══════════════════════════════════════════════ */

/**
 * Render live analytics stat cards
 */
function renderDashboard() {
  const blr   = leads.filter(l => l.city === 'Bangalore').length;
  const pune  = leads.filter(l => l.city === 'Pune').length;
  const ggn   = leads.filter(l => l.city === 'Gurugram').length;
  const res   = leads.filter(l => l.type === 'Residential').length;
  const com   = leads.filter(l => l.type === 'Commercial').length;
  const avail = LISTINGS.filter(l => l.status === 'Available').length;
  const active = conversationHistory.length > 0 ? 1 : 0;

  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-card">
      <div class="stat-num">${leads.length}</div>
      <div class="stat-label">Total Leads</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${blr}</div>
      <div class="stat-label">Bangalore</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${pune}</div>
      <div class="stat-label">Pune</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${ggn}</div>
      <div class="stat-label">Gurugram</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${res}</div>
      <div class="stat-label">Residential</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${com}</div>
      <div class="stat-label">Commercial</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${avail}</div>
      <div class="stat-label">Available</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">${active}</div>
      <div class="stat-label">Active Chats</div>
    </div>`;
}

/**
 * Render agent cards with their lead counts
 */
function renderAgents() {
  document.getElementById('agentsList').innerHTML = AGENTS.map(a => {
    const count = leads.filter(l => l.city === a.city).length;
    return `
      <div class="agent-card">
        <div class="agent-avatar" style="background:${a.color}">${a.emoji}</div>
        <div>
          <div class="agent-name">${a.name}</div>
          <div class="agent-spec">${a.city} Specialist</div>
        </div>
        <div class="agent-count">${count}</div>
      </div>`;
  }).join('');
}
