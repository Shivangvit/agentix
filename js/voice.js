/* ═══════════════════════════════════════════════
   VOICE — Speech recognition & synthesis
   ═══════════════════════════════════════════════ */

let voiceEnabled = false;
let isRecording  = false;
let recognition  = null;

/**
 * Initialize Web Speech API recognition (if supported)
 */
function initVoice() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    console.warn('Speech recognition not supported in this browser');
    return;
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.lang = 'en-IN';
  recognition.interimResults = false;

  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    document.getElementById('msgInput').value = transcript;
    stopRecording();
    sendMessage(transcript);
  };

  recognition.onerror = () => stopRecording();
  recognition.onend   = () => stopRecording();

  // Pre-load voices for synthesis
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
}

/**
 * Toggle voice output on/off
 */
function toggleVoice() {
  voiceEnabled = !voiceEnabled;
  const btn = document.getElementById('voiceToggle');
  btn.textContent = voiceEnabled ? '🔊' : '🔇';
  btn.classList.toggle('active', voiceEnabled);
}

/**
 * Speak text using SpeechSynthesis
 * @param {string} text - Text to speak
 */
function speak(text) {
  if (!voiceEnabled || !window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(
    text.replace(/[*_#]/g, '')
  );
  utterance.lang  = 'en-IN';
  utterance.rate  = 1;
  utterance.pitch = 1.1;

  // Prefer a female English voice
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find(v => v.lang.startsWith('en') && v.name.toLowerCase().includes('female')) ||
    voices.find(v => v.lang.startsWith('en-IN')) ||
    voices.find(v => v.lang.startsWith('en'));

  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
}

/**
 * Toggle voice recording on/off
 */
function toggleRecording() {
  if (!recognition) return;
  if (isRecording) stopRecording();
  else startRecording();
}

/**
 * Start recording
 */
function startRecording() {
  isRecording = true;
  document.getElementById('recBanner').classList.add('show');
  document.getElementById('sendBtn').style.color = 'var(--red)';
  recognition.start();
}

/**
 * Stop recording
 */
function stopRecording() {
  isRecording = false;
  document.getElementById('recBanner').classList.remove('show');
  document.getElementById('sendBtn').style.color = '';
  try { recognition.stop(); } catch (e) { /* already stopped */ }
}
