const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

let allQuestions = [];
let filteredQuestions = [];
let currentSubject = '';
let currentTopic = '';
let quizMode = false;
let userAnswers = {};  // qid -> selected
let showUnansweredOnly = false;

// ===== PROGRESS TRACKING =====
function getAnsweredSet() {
  try { return new Set(JSON.parse(localStorage.getItem('defenceprep_answered') || '[]')); }
  catch(e) { return new Set(); }
}
function markAnswered(qid) {
  const s = getAnsweredSet();
  s.add(qid);
  localStorage.setItem('defenceprep_answered', JSON.stringify([...s]));
}
function clearProgress() {
  if (!confirm('Reset all progress? This cannot be undone.')) return;
  localStorage.removeItem('defenceprep_answered');
  userAnswers = {};
  renderQuestions(filteredQuestions, false);
}
function toggleUnanswered() {
  showUnansweredOnly = !showUnansweredOnly;
  const btn = document.getElementById('unansweredBtn');
  if (btn) btn.textContent = showUnansweredOnly ? 'Show All' : 'Show Unanswered';
  applyClientFilter();
}
function applyClientFilter() {
  if (!showUnansweredOnly) { renderQuestions(filteredQuestions, false); return; }
  const answered = getAnsweredSet();
  const unanswered = filteredQuestions.filter(q => !answered.has(q.id));
  renderQuestions(unanswered, false);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
  await loadStats();
  await loadQuestions();
  buildTopicSidebar();
});

async function loadStats() {
  try {
    const res = await fetch(`${API}/cds/pyq/stats`);
    const data = await res.json();
    document.getElementById('totalQ').textContent = data.total_questions;
    document.getElementById('yearRange').textContent = data.year_range;
  } catch (e) { /* silent */ }
}

async function loadQuestions(subject = '', topic = '', year = '', paper = '') {
  let url = `${API}/cds/pyq?`;
  if (subject) url += `subject=${encodeURIComponent(subject)}&`;
  if (topic)   url += `topic=${encodeURIComponent(topic)}&`;
  if (year)    url += `year=${year}&`;
  if (paper)   url += `paper=${paper}&`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    allQuestions = data.questions;
    filteredQuestions = allQuestions;
    applyClientFilter();
    buildTopicSidebar();
    document.getElementById('filterResult').textContent =
      `${data.total} question${data.total !== 1 ? 's' : ''} found`;
  } catch (e) {
    document.getElementById('questionsContainer').innerHTML =
      '<p style="color:#f07080;padding:2rem">Backend not reachable. Start the server first.</p>';
  }
}

// ===== SUBJECT SWITCH =====
function switchSubject(subject, btn) {
  currentSubject = subject;
  currentTopic = '';
  quizMode = false;
  userAnswers = {};

  document.querySelectorAll('.subj-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.getElementById('yearFilter').value = '';
  document.getElementById('paperFilter').value = '';
  document.getElementById('quizBanner').classList.add('hidden');
  document.getElementById('submitRow').classList.add('hidden');

  if (subject === '') {
    renderSubjectOverview();
    buildTopicSidebar();
    document.getElementById('filterResult').textContent = '';
    return;
  }

  loadQuestions(subject);
}

// ===== APPLY FILTERS =====
function applyFilters() {
  const year  = document.getElementById('yearFilter').value;
  const paper = document.getElementById('paperFilter').value;
  loadQuestions(currentSubject, currentTopic, year, paper);
}

// ===== TOPIC SIDEBAR =====
function buildTopicSidebar() {
  const sidebar = document.getElementById('topicSidebar');

  if (!currentSubject) {
    sidebar.innerHTML = '<div class="sidebar-header">Select a subject</div>';
    return;
  }

  // Build topic counts from current allQuestions
  const topicMap = {};
  allQuestions.forEach(q => {
    topicMap[q.topic] = (topicMap[q.topic] || 0) + 1;
  });

  const total = allQuestions.length;
  let html = `
    <div class="sidebar-header">Topics — ${currentSubject.split(' ')[0]}</div>
    <div class="topic-item ${currentTopic === '' ? 'active' : ''}" onclick="selectTopic('')">
      All Topics <span class="topic-count">${total}</span>
    </div>
  `;

  Object.entries(topicMap).sort().forEach(([topic, count]) => {
    const active = currentTopic === topic ? 'active' : '';
    html += `
      <div class="topic-item ${active}" onclick="selectTopic('${topic.replace(/'/g, "\\'")}')">
        ${topic} <span class="topic-count">${count}</span>
      </div>`;
  });

  sidebar.innerHTML = html;
}

function selectTopic(topic) {
  currentTopic = topic;
  const year  = document.getElementById('yearFilter').value;
  const paper = document.getElementById('paperFilter').value;
  quizMode = false;
  userAnswers = {};
  document.getElementById('quizBanner').classList.add('hidden');
  document.getElementById('submitRow').classList.add('hidden');
  loadQuestions(currentSubject, topic, year, paper);
}

// ===== SUBJECT OVERVIEW (when All Subjects tab) =====
async function renderSubjectOverview() {
  try {
    const [subjectsRes, statsRes] = await Promise.all([
      fetch(`${API}/cds/subjects`),
      fetch(`${API}/cds/pyq/stats`)
    ]);
    const subjData = await subjectsRes.json();
    const statsData = await statsRes.json();

    let html = '<div class="subject-overview">';
    Object.entries(subjData.subjects).forEach(([name, info]) => {
      const stats = statsData.subjects[name] || {};
      const qCount = stats.total || 0;
      html += `
        <div class="subj-overview-card" onclick="document.querySelector('[data-subject=\\'${name}\\']').click()">
          <div class="subj-icon">${info.icon}</div>
          <div class="subj-title">${name}</div>
          <div class="subj-desc">${info.description}</div>
          <div style="color:var(--gold-light);font-size:0.82rem;margin-bottom:0.7rem">
            ${qCount} PYQs · ${info.total_marks} marks · ${info.questions_count} questions in exam
          </div>
          <div class="subj-topics-preview">
            ${info.topics.map(t => `<span class="topic-chip">${t}</span>`).join('')}
          </div>
        </div>`;
    });
    html += '</div>';
    document.getElementById('questionsContainer').innerHTML = html;
    document.getElementById('filterResult').textContent = '';
  } catch (e) {
    document.getElementById('questionsContainer').innerHTML =
      '<p style="color:#888;padding:2rem">Could not load subject overview.</p>';
  }
}

// ===== RENDER QUESTIONS =====
function renderQuestions(questions, showAnswers = false) {
  if (!currentSubject) { renderSubjectOverview(); return; }
  if (questions.length === 0) {
    document.getElementById('questionsContainer').innerHTML =
      '<p style="color:#666;padding:2rem;text-align:center">No questions found for this filter.</p>';
    return;
  }
  const answered = getAnsweredSet();
  const html = questions.map((q, idx) => {
    const answeredNow = userAnswers[q.id] !== undefined;
    const doneGlobally = answered.has(q.id);
    const cardClass = answeredNow
      ? (userAnswers[q.id] === q.answer ? 'answered correct-card' : 'answered wrong-card')
      : '';

    return `
      <div class="q-card ${cardClass}" id="qcard-${q.id}">
        <div class="q-meta">
          <span class="q-badge badge-year">${q.year}</span>
          <span class="q-badge badge-paper">Paper ${q.paper}</span>
          <span class="q-badge badge-topic">${q.topic}</span>
          ${!currentSubject ? `<span class="q-badge badge-subject">${q.subject}</span>` : ''}
          <span class="q-number">Q${idx + 1}</span>
          ${doneGlobally && !answeredNow ? '<span class="done-badge">✅ Done</span>' : ''}
        </div>
        <div class="q-text">${q.question}</div>
        <div class="q-options">
          ${q.options.map(opt => {
            let cls = '';
            if (answeredNow || showAnswers) {
              if (opt === q.answer) cls = 'correct';
              else if (opt === userAnswers[q.id]) cls = 'wrong';
            }
            return `<button class="q-option ${cls}" 
              ${answeredNow || showAnswers ? 'disabled' : ''}
              onclick="selectAnswer(${q.id}, '${opt.replace(/'/g,"\\'")}', '${q.answer.replace(/'/g,"\\'")}', this)">
              ${opt}
            </button>`;
          }).join('')}
        </div>
        ${(answeredNow || showAnswers) ? `<div class="q-explanation">💡 ${q.explanation}</div>` : ''}
      </div>`;
  }).join('');

  document.getElementById('questionsContainer').innerHTML = html;
}

// ===== ANSWER SELECTION =====
function selectAnswer(qid, selected, correct, btn) {
  if (userAnswers[qid] !== undefined) return;

  userAnswers[qid] = selected;
  markAnswered(qid);  // save to localStorage

  const card = document.getElementById(`qcard-${qid}`);
  card.classList.add('answered');

  card.querySelectorAll('.q-option').forEach(b => {
    b.disabled = true;
    if (b.textContent.trim() === correct) b.classList.add('correct');
  });
  if (selected !== correct) {
    btn.classList.add('wrong');
    card.classList.add('wrong-card');
  } else {
    card.classList.add('correct-card');
  }

  // Show explanation
  const q = filteredQuestions.find(x => x.id === qid);
  if (q && !card.querySelector('.q-explanation')) {
    const exp = document.createElement('div');
    exp.className = 'q-explanation';
    exp.textContent = '💡 ' + q.explanation;
    card.appendChild(exp);
  }

  // Remove done badge if present (just answered now)
  const doneBadge = card.querySelector('.done-badge');
  if (doneBadge) doneBadge.remove();

  // Update answered count
  if (quizMode) {
    const count = Object.keys(userAnswers).length;
    document.getElementById('answeredCount').textContent =
      `${count} / ${filteredQuestions.length} answered`;
  }
}

// ===== QUIZ MODE =====
function startQuizMode() {
  if (filteredQuestions.length === 0) return;
  quizMode = true;
  userAnswers = {};
  document.getElementById('quizBanner').classList.add('hidden');
  renderQuestions(filteredQuestions, false);

  // Reset all answers (re-render without answers shown)
  document.getElementById('submitRow').classList.remove('hidden');
  document.getElementById('answeredCount').textContent =
    `0 / ${filteredQuestions.length} answered`;

  document.getElementById('questionsContainer').scrollIntoView({ behavior: 'smooth' });
}

function submitQuiz() {
  if (filteredQuestions.length === 0) return;

  // Mark all attempted questions as done
  Object.keys(userAnswers).forEach(qid => markAnswered(parseInt(qid)));

  const total = filteredQuestions.length;
  const correct = filteredQuestions.filter(q => userAnswers[q.id] === q.answer).length;
  const attempted = Object.keys(userAnswers).length;
  const score = Math.round(correct / total * 100);

  const level = score >= 80 ? '🎖️ Excellent — Ready to crack CDS!'
    : score >= 60 ? '👍 Good — Focus on weak topics'
    : score >= 40 ? '📚 Average — More practice needed'
    : '💪 Keep going — Revise and retry';

  document.getElementById('quizScoreNum').textContent = `${score}%`;
  document.getElementById('quizScoreMsg').innerHTML =
    `${correct}/${total} correct · ${attempted} attempted<br><span style="color:var(--gold-light)">${level}</span>`;
  document.getElementById('quizBanner').classList.remove('hidden');
  document.getElementById('submitRow').classList.add('hidden');

  // Reveal all answers
  renderQuestions(filteredQuestions, true);
  document.getElementById('quizBanner').scrollIntoView({ behavior: 'smooth' });
}

function resetQuiz() {
  quizMode = false;
  userAnswers = {};
  document.getElementById('quizBanner').classList.add('hidden');
  document.getElementById('submitRow').classList.add('hidden');
  renderQuestions(filteredQuestions, false);
}

// Initial render — show overview
window.addEventListener('load', () => {
  renderSubjectOverview();
  document.getElementById('topicSidebar').innerHTML =
    '<div class="sidebar-header">Select a subject above</div>';
});
