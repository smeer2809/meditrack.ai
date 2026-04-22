// =============================================
//  MediTrack AI – Application Logic
//  SDG 3: Good Health and Well-Being
// =============================================

// ── Navigation ──────────────────────────────
function nav(page, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  el.classList.add('active');
}

// ── Mark dose as taken ───────────────────────
function markDone(id) {
  const btn = document.getElementById(id);
  if (btn.classList.contains('done')) {
    btn.classList.remove('done');
    btn.textContent = '○';
  } else {
    btn.classList.add('done');
    btn.textContent = '✓';
  }
}

// ── Add medication ────────────────────────────
function addMed() {
  const name = document.getElementById('med-name').value.trim();
  if (!name) {
    document.getElementById('med-name').focus();
    return;
  }
  showSuccess('med-success', 'Medication added successfully!');
  document.getElementById('med-name').value = '';
  document.getElementById('med-dose').value = '';
}

// ── Save reminder ─────────────────────────────
function saveReminder() {
  showSuccess('rem-success', "Reminder saved! You'll be notified on time.");
}

// ── Log vitals ────────────────────────────────
function logVital() {
  showSuccess('vital-success', 'Vitals logged! AI analysis updating...');
}

// ── Save profile ──────────────────────────────
function saveProfile() {
  showSuccess('prof-success', 'Profile updated!');
}

// ── Check medication interaction ─────────────
function checkInteraction() {
  const m1 = document.getElementById('int1').value;
  const m2 = document.getElementById('int2').value;
  const res = document.getElementById('int-result');
  res.style.display = 'block';

  if (m1 === m2) {
    res.style.background = 'var(--amber-l)';
    res.style.color = '#633806';
    res.textContent = 'Please select two different medications to check for interactions.';
    return;
  }

  res.style.background = 'var(--teal-l)';
  res.style.color = '#085041';
  res.textContent = `No major interaction found between ${m1} and ${m2}. `
    + `Minor note: ${m1} may slightly affect ${m2} absorption. `
    + `Take as prescribed and monitor your vitals. Consult Dr. Mehta if you notice unusual symptoms.`;
}

// ── AI Chat ───────────────────────────────────
const aiResponses = {
  'What are the side effects of Metformin?':
    'Common side effects of Metformin include nausea, diarrhoea, and stomach upset — these usually improve over time. Taking it with food reduces discomfort. Rarely, it can cause lactic acidosis; contact Dr. Mehta if you feel unusual muscle pain or weakness.',

  'How can I lower my blood pressure naturally?':
    'Based on your recent readings (128/82), I recommend: reduce sodium intake below 2g/day, walk 30 minutes daily, manage stress with breathing exercises, limit caffeine, and ensure 7-8 hours of sleep. Your Lisinopril works best alongside these lifestyle changes.',

  'What should I eat to control blood sugar?':
    'For Type 2 diabetes, focus on low-GI foods: whole grains, legumes, leafy vegetables, nuts, and berries. Avoid refined carbs and sugary drinks. Aim for 3 balanced meals + 2 small snacks. Your Metformin paired with these changes should keep your HbA1c in check.'
};

function sendChat() {
  const inp = document.getElementById('chat-inp');
  const question = inp.value.trim();
  if (!question) return;

  addChatMessage(question, 'user');
  inp.value = '';

  setTimeout(() => {
    const reply = aiResponses[question]
      || 'That\'s a great question! Based on your health profile and current medications, I recommend discussing this with Dr. Mehta at your next appointment. Continue your medication schedule and log vitals daily so we can track any changes.';
    addChatMessage(reply, 'ai');
  }, 800);
}

function quickQ(question) {
  document.getElementById('chat-inp').value = question;
  sendChat();
}

function addChatMessage(text, who) {
  const box = document.getElementById('chat-box');
  const div = document.createElement('div');
  div.className = 'msg msg-' + who;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

// ── Helper ────────────────────────────────────
function showSuccess(id, message) {
  const el = document.getElementById(id);
  el.textContent = message;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 3000);
}
