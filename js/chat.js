/* ═══════════════════════════════════════════════
   CHAT UI — Messages, bubbles, chips, typing
   ═══════════════════════════════════════════════ */

/**
 * Get current timestamp string
 */
function getTime() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit', hour12: true
  });
}

/**
 * Format markdown-lite text for display
 */
function formatText(t) {
  return t
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}

/**
 * Ensure date pill exists at top of chat
 */
function ensureDatePill() {
  const container = document.getElementById('chatMessages');
  if (container.querySelector('.date-pill')) return;
  const dp = document.createElement('div');
  dp.className = 'date-pill';
  const d = new Date();
  dp.textContent = `Today, ${d.getDate()} ${d.toLocaleString('en', { month: 'long' })} ${d.getFullYear()}`;
  container.appendChild(dp);
}

/**
 * Add a message bubble to the chat
 * @param {string} text - Message content
 * @param {'user'|'bot'} type - Sender type
 * @returns {HTMLElement} The created message element
 */
function addMessage(text, type) {
  // Remove welcome screen on first message
  const welcome = document.getElementById('welcomeScreen');
  if (welcome) welcome.remove();

  ensureDatePill();

  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${type}`;

  const receipt = type === 'user'
    ? '<span class="read-receipt sent">✓</span>'
    : '';

  div.innerHTML = `
    <div class="msg-text">${formatText(text)}</div>
    <div class="msg-meta">
      <span>${getTime()}</span>${receipt}
    </div>`;

  container.appendChild(div);
  container.scrollTop = container.scrollHeight;

  // Animate read receipts: sent → delivered → read
  if (type === 'user') {
    const rr = div.querySelector('.read-receipt');
    setTimeout(() => {
      rr.className = 'read-receipt delivered';
      rr.textContent = '✓✓';
    }, 800);
    setTimeout(() => {
      rr.className = 'read-receipt read';
      rr.textContent = '✓✓';
    }, 2000);
  }

  return div;
}

/**
 * Add quick-reply chip buttons below the last bot message
 * @param {string[]} chips - Array of chip labels
 */
function addChips(chips) {
  const container = document.getElementById('chatMessages');
  const row = document.createElement('div');
  row.className = 'chips-row';

  chips.forEach(label => {
    const btn = document.createElement('button');
    btn.className = 'chip';
    btn.textContent = label;
    btn.onclick = () => {
      row.remove();
      sendMessage(label);
    };
    row.appendChild(btn);
  });

  container.appendChild(row);
  container.scrollTop = container.scrollHeight;
}

/**
 * Show the typing indicator (three bouncing dots)
 */
function showTyping() {
  const container = document.getElementById('chatMessages');
  const d = document.createElement('div');
  d.className = 'typing-indicator';
  d.id = 'typingBubble';
  d.innerHTML = '<span></span><span></span><span></span>';
  container.appendChild(d);
  container.scrollTop = container.scrollHeight;

  document.getElementById('statusText').textContent = 'typing…';
  document.getElementById('statusText').style.color = 'var(--gold)';
}

/**
 * Remove the typing indicator
 */
function hideTyping() {
  const t = document.getElementById('typingBubble');
  if (t) t.remove();

  document.getElementById('statusText').textContent = 'online';
  document.getElementById('statusText').style.color = 'var(--grn)';
}

/**
 * Handle welcome chip click
 */
function sendWelcome(text) {
  sendMessage(text);
}

/**
 * Main send message flow — user sends text, Aria responds
 * @param {string} text - User's message
 */
async function sendMessage(text) {
  const inp = document.getElementById('msgInput');
  inp.value = '';
  inp.style.height = 'auto';
  updateSendButton();

  addMessage(text, 'user');
  conversationHistory.push({ role: 'user', content: text });

  showTyping();

  try {
    const reply = await callAria(conversationHistory);
    hideTyping();

    // ── Parse LEAD JSON ──
    const leadMatch = reply.match(/LEAD:\s*(\{[^}]+\})/);
    if (leadMatch) {
      try {
        const ld = JSON.parse(leadMatch[1]);
        processLead(ld);
      } catch (e) {
        console.warn('Failed to parse LEAD JSON:', e);
      }
    }

    // ── Parse CHIPS ──
    let chips = [];
    const chipMatch = reply.match(/CHIPS:\s*\[([^\]]+)\]/);
    if (chipMatch) {
      chips = chipMatch[1].split('|').map(s => s.trim());
    }

    // ── Clean display text (strip LEAD/CHIPS metadata) ──
    let displayText = reply
      .replace(/LEAD:\s*\{[^}]+\}/g, '')
      .replace(/CHIPS:\s*\[[^\]]+\]/g, '')
      .trim();

    addMessage(displayText, 'bot');
    if (chips.length) addChips(chips);

    // Speak response if voice is enabled
    speak(displayText);

    conversationHistory.push({ role: 'assistant', content: reply });

  } catch (e) {
    hideTyping();
    addMessage('Sorry, I encountered an error. Please check your API key and try again.', 'bot');
    console.error('sendMessage error:', e);
  }
}

/**
 * Update send button appearance (mic ↔ send arrow)
 */
function updateSendButton() {
  const inp = document.getElementById('msgInput');
  const btn = document.getElementById('sendBtn');
  if (inp.value.trim()) {
    btn.className = 'send';
    btn.textContent = '➤';
  } else {
    btn.className = 'mic';
    btn.textContent = '🎤';
  }
}

/**
 * Handle send button click — send text or start voice
 */
function handleSendBtn() {
  const inp = document.getElementById('msgInput');
  if (inp.value.trim()) {
    sendMessage(inp.value.trim());
  } else {
    toggleRecording();
  }
}

/**
 * Set up input field event listeners
 */
function setupInput() {
  const inp = document.getElementById('msgInput');

  inp.addEventListener('input', () => {
    // Auto-resize
    inp.style.height = 'auto';
    inp.style.height = Math.min(inp.scrollHeight, 120) + 'px';
    updateSendButton();
  });

  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inp.value.trim()) sendMessage(inp.value.trim());
    }
  });
}
