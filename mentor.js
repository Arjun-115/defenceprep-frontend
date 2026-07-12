const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

// ===== TAB SWITCHING =====
function showTab(name, btn) {
  document.querySelectorAll('.tab-content').forEach(t => { t.classList.add('hidden'); t.classList.remove('active'); });
  document.querySelectorAll('.mtab').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.remove('hidden');
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
}

// ===== CHAT MENTOR =====
async function sendChat() {
  const input = document.getElementById('chatInput');
  const q = input.value.trim();
  if (!q) return;
  input.value = '';
  appendMsg('user', q);
  appendMsg('bot', '...', 'typing-indicator');
  try {
    const res = await fetch(`${API}/mentor/chat?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    removeTyping();
    appendMsg('bot', data.reply);
  } catch(e) {
    removeTyping();
    appendMsg('bot', '⚠️ Could not reach the server. Make sure the backend is running.');
  }
}

function askPrompt(text) {
  document.getElementById('chatInput').value = text;
  sendChat();
}

function appendMsg(type, text, id) {
  const box = document.getElementById('chatBox');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  if (id) div.id = id;
  div.innerHTML = `
    <div class="chat-avatar">${type === 'bot' ? '🤖' : '🎖️'}</div>
    <div class="chat-bubble">${text.replace(/\n/g,'<br>')}</div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}

// ===== ASSESSMENT =====
let assessQuestions = [];
let assessIndex = 0;
let assessAnswers = [];
let assessTimer = null;
let assessSeconds = 0;
let assessCorrect = 0;

async function startAssessment() {
  const subject = document.getElementById('assessSubject').value;
  const count = parseInt(document.getElementById('assessCount').value);
  const yearRange = document.getElementById('assessYear').value;

  let url = `${API}/cds/pyq?`;
  if (subject) url += `subject=${encodeURIComponent(subject)}&`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    let qs = data.questions;

    // Filter by year range
    if (yearRange === 'recent') qs = qs.filter(q => q.year >= 2020);
    else if (yearRange === 'old') qs = qs.filter(q => q.year <= 2019);

    // Shuffle and pick
    qs = qs.sort(() => Math.random() - 0.5).slice(0, count);

    if (qs.length === 0) {
      alert('No questions found for this filter. Try changing subject or year.');
      return;
    }

    assessQuestions = qs;
    assessIndex = 0;
    assessAnswers = [];
    assessCorrect = 0;
    assessSeconds = 0;

    document.getElementById('assessSetup').classList.add('hidden');
    document.getElementById('assessQuiz').classList.remove('hidden');

    startTimer();
    renderAssessQuestion();
  } catch(e) {
    alert('Could not load questions. Ensure backend is running.');
  }
}

function startTimer() {
  clearInterval(assessTimer);
  assessTimer = setInterval(() => {
    assessSeconds++;
    const m = Math.floor(assessSeconds / 60);
    const s = assessSeconds % 60;
    document.getElementById('assessTimer').textContent = `⏱ ${m}:${s.toString().padStart(2,'0')}`;
  }, 1000);
}

function renderAssessQuestion() {
  const total = assessQuestions.length;
  if (assessIndex >= total) { finishAssessment(); return; }

  const q = assessQuestions[assessIndex];
  const pct = (assessIndex / total) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('qCounter').textContent = `Question ${assessIndex + 1}/${total}`;
  document.getElementById('assessScore').textContent = `✅ ${assessCorrect} correct`;

  document.getElementById('assessQuestion').innerHTML = `
    <div class="assess-q-meta">
      <span class="q-badge badge-year">${q.year}</span>
      <span class="q-badge badge-paper">Paper ${q.paper}</span>
      <span class="q-badge badge-topic">${q.topic}</span>
      <span class="q-badge badge-subject">${q.subject}</span>
    </div>
    <div class="assess-q-text">Q${assessIndex+1}. ${q.question}</div>
    <div class="assess-options">
      ${q.options.map(opt => `
        <button class="assess-option" onclick="selectAssessAnswer('${opt.replace(/'/g,"\\'")}', '${q.answer.replace(/'/g,"\\'")}', this, ${q.id}, '${q.topic}', '${q.explanation.replace(/'/g,"\\'")}')">
          ${opt}
        </button>`).join('')}
    </div>
    <div id="assess-exp" class="assess-explanation hidden"></div>
    <div class="assess-next-btn hidden" id="nextBtn">
      <button class="btn btn-primary" onclick="nextAssessQuestion()">
        ${assessIndex + 1 < assessQuestions.length ? 'Next Question →' : 'See My Results →'}
      </button>
    </div>`;
}

function selectAssessAnswer(selected, correct, btn, qid, topic, explanation) {
  document.querySelectorAll('.assess-option').forEach(b => b.disabled = true);
  const isCorrect = selected === correct;

  document.querySelectorAll('.assess-option').forEach(b => {
    if (b.textContent.trim() === correct) b.classList.add('correct');
  });
  if (!isCorrect) btn.classList.add('wrong');
  else assessCorrect++;

  document.getElementById('assess-exp').textContent = '💡 ' + explanation;
  document.getElementById('assess-exp').classList.remove('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');

  assessAnswers.push({ question_id: qid, topic, subject: assessQuestions[assessIndex].subject, correct: isCorrect, year: assessQuestions[assessIndex].year });
  document.getElementById('assessScore').textContent = `✅ ${assessCorrect} correct`;
}

function nextAssessQuestion() {
  assessIndex++;
  renderAssessQuestion();
}

async function finishAssessment() {
  clearInterval(assessTimer);
  document.getElementById('progressFill').style.width = '100%';
  document.getElementById('assessQuestion').innerHTML = '<div style="text-align:center;color:#888;padding:3rem">Analysing your performance... 🤖</div>';

  try {
    const res = await fetch(`${API}/mentor/analyse`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: assessAnswers })
    });
    const report = await res.json();
    renderReport(report);

    // Switch to report tab
    document.querySelectorAll('.mtab')[2].click();
    // Reset assessment for next time
    setTimeout(() => {
      document.getElementById('assessSetup').classList.remove('hidden');
      document.getElementById('assessQuiz').classList.add('hidden');
    }, 500);
  } catch(e) {
    document.getElementById('assessQuestion').innerHTML = '<p style="color:#f08090;text-align:center">Could not generate report. Please try again.</p>';
  }
}

// ===== REPORT RENDERER =====
function renderReport(r) {
  document.getElementById('reportEmpty').classList.add('hidden');
  document.getElementById('reportContent').classList.remove('hidden');

  const s = r.summary;
  const scoreColor = s.score_percent >= 75 ? '#28a745' : s.score_percent >= 50 ? '#ffc107' : '#dc3545';

  let html = `
    <div class="report-summary">
      <div><div class="report-stat-num" style="color:${scoreColor}">${s.score_percent}%</div><div class="report-stat-label">Overall Score</div></div>
      <div><div class="report-stat-num" style="color:#28a745">${s.correct}</div><div class="report-stat-label">Correct</div></div>
      <div><div class="report-stat-num" style="color:#dc3545">${s.wrong}</div><div class="report-stat-label">Wrong</div></div>
      <div><div class="report-stat-num">${s.level}</div><div class="report-stat-label">Level</div></div>
    </div>
    <div style="background:rgba(255,255,255,0.04);border-radius:10px;padding:1rem 1.5rem;margin-bottom:2rem;color:#ccc;border-left:3px solid var(--gold)">
      🤖 <strong style="color:var(--gold-light)">AI Mentor says:</strong> ${s.message}
    </div>`;

  // Topic Performance
  html += `<div class="report-section"><h3>📊 Topic-wise Performance</h3>`;
  Object.entries(r.topic_performance).sort((a,b) => a[1].accuracy - b[1].accuracy).forEach(([topic, stat]) => {
    const barClass = stat.accuracy < 50 ? 'bar-weak' : stat.accuracy < 75 ? 'bar-medium' : 'bar-strong';
    const tagClass = stat.accuracy < 50 ? 'tag-weak' : stat.accuracy < 75 ? 'tag-medium' : 'tag-strong';
    const tagLabel = stat.accuracy < 50 ? 'Weak' : stat.accuracy < 75 ? 'Medium' : 'Strong';
    html += `
      <div class="topic-row">
        <div class="topic-name">${topic}</div>
        <div class="topic-bar-wrap"><div class="topic-bar-fill ${barClass}" style="width:${stat.accuracy}%"></div></div>
        <div class="topic-pct">${stat.accuracy}%</div>
        <span class="${tagClass}">${tagLabel}</span>
        <span style="color:#666;font-size:0.78rem">${stat.correct}/${stat.attempted}</span>
      </div>`;
  });
  html += `</div>`;

  // AI Mentor Advice
  if (Object.keys(r.mentor_advice).length > 0) {
    html += `<div class="report-section"><h3>🤖 AI Mentor's Personalised Tips</h3>`;
    Object.entries(r.mentor_advice).forEach(([topic, advice]) => {
      html += `<div class="mentor-tip-box">
        <div class="mentor-tip-topic">📌 ${topic} <span style="color:#888;font-size:0.78rem">(${advice.difficulty} · ${advice.accuracy}% accuracy)</span></div>
        ${advice.tips.map(t => `<div class="mentor-tip-item">${t}</div>`).join('')}
      </div>`;
    });
    html += `</div>`;
  }

  // Study Plan
  html += `<div class="report-section"><h3>📅 Your Personalised Study Plan</h3>`;
  r.study_plan.forEach(p => {
    const cls = p.priority === 'High' ? 'priority-high' : p.priority === 'Medium' ? 'priority-medium' : 'priority-maintain';
    const tagCls = p.priority === 'High' ? 'tag-weak' : p.priority === 'Medium' ? 'tag-medium' : 'tag-strong';
    html += `<div class="study-plan-row ${cls}">
      <span class="plan-topic">${p.topic}</span>
      <span class="${tagCls}">${p.priority}</span>
      <span class="plan-target">🎯 ${p.daily_target}</span>
      <span class="plan-time">⏰ ${p.timeframe}</span>
    </div>`;
  });
  html += `</div>`;

  // Retake button
  html += `<div style="text-align:center;margin-top:2rem">
    <button class="btn btn-primary" onclick="document.querySelectorAll('.mtab')[1].click()">🔄 Retake Assessment</button>
    <a href="cds.html" class="btn btn-outline" style="margin-left:1rem">📚 Practice PYQs</a>
  </div>`;

  document.getElementById('reportContent').innerHTML = html;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('chatInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendChat();
  });
});
