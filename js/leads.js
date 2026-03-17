/* ═══════════════════════════════════════════════
   LEAD CRM — Capture, render, update leads
   ═══════════════════════════════════════════════ */

let leads = [];

/**
 * Process a lead object parsed from Aria's LEAD: JSON
 * Upserts into the leads array and refreshes UI
 * @param {Object} ld - Lead data from Aria
 */
function processLead(ld) {
  const step = parseInt(ld.step) || 1;
  currentStep = step;
  renderFlow();

  // Upsert: update existing lead by name, or create new
  const existing = leads.findIndex(l => l.name === ld.name && ld.name);

  if (existing >= 0) {
    leads[existing] = {
      ...leads[existing],
      ...ld,
      status: leads[existing].status || 'New'
    };
  } else if (ld.name) {
    leads.push({
      ...ld,
      status: 'New',
      id: Date.now()
    });
  }

  renderLeads();
  renderDashboard();
  renderAgents();
}

/**
 * Render all lead cards in the Leads tab
 */
function renderLeads() {
  document.getElementById('leadBadge').textContent = leads.length;
  const container = document.getElementById('leadsContainer');

  if (!leads.length) {
    container.innerHTML = `
      <p style="color:var(--text3);text-align:center;padding:40px 0;font-size:13px">
        No leads yet. Start chatting with Aria to capture leads.
      </p>`;
    return;
  }

  container.innerHTML = leads.map((l, i) => `
    <div class="lead-card ${l.type === 'Commercial' ? 'commercial' : ''}">
      <div class="lc-top">
        <span class="lc-name">${l.name || 'Unknown'}</span>
        <span class="lc-purpose ${(l.purpose || '').toLowerCase()}">${l.purpose || '—'}</span>
      </div>
      <div class="lc-row">
        ${l.city     ? `<span class="lc-tag">📍 ${l.city}</span>`     : ''}
        ${l.type     ? `<span class="lc-tag">${l.type === 'Residential' ? '🏠' : '🏢'} ${l.type}</span>` : ''}
        ${l.budget   ? `<span class="lc-tag">💰 ${l.budget}</span>`   : ''}
        ${l.area     ? `<span class="lc-tag">📌 ${l.area}</span>`     : ''}
        ${l.config   ? `<span class="lc-tag">🏗 ${l.config}</span>`   : ''}
        ${l.timeline ? `<span class="lc-tag">⏰ ${l.timeline}</span>` : ''}
        ${l.phone    ? `<span class="lc-tag">📞 ${l.phone}</span>`    : ''}
      </div>
      <select class="lead-status-sel" onchange="updateLeadStatus(${i}, this.value)">
        <option ${l.status === 'New'         ? 'selected' : ''}>New</option>
        <option ${l.status === 'Contacted'   ? 'selected' : ''}>Contacted</option>
        <option ${l.status === 'Viewing'     ? 'selected' : ''}>Viewing</option>
        <option ${l.status === 'Negotiating' ? 'selected' : ''}>Negotiating</option>
        <option ${l.status === 'Closed'      ? 'selected' : ''}>Closed</option>
      </select>
    </div>
  `).join('');
}

/**
 * Update a lead's status
 * @param {number} index - Lead index
 * @param {string} value - New status
 */
function updateLeadStatus(index, value) {
  leads[index].status = value;
}
