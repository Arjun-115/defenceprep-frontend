const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

let allQuestions = [];
let answers = {};   // {question_id: option_letter}
let marked = {};    // {question_id: true}
let currentSubject = 'English';
let timerInterval = null;
let secondsLeft = 7200; // 2 hours

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

async function startTest() {
  document.getElementById('setupScreen').classList.add('hidden');
  document.getElementById('testScreen').classList.remove('hidden');

  try {
    const res = await fetch(`${API}/mocktest/questions`);
    const data = await res.json();
    allQuestions = data.questions;
  } catch (e) {
    // fallback: build minimal local questions
    allQuestions = [];
    console.error('Failed to load questions from API', e);
  }

  renderQuestions();
  renderPalette();
  startTimer();
}

function startTimer() {
  const display = document.getElementById('timerDisplay');
  timerInterval = setInterval(() => {
    secondsLeft--;
    const h = Math.floor(secondsLeft / 3600);
    const m = Math.floor((secondsLeft % 3600) / 60);
    const s = secondsLeft % 60;
    display.textContent = `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if (secondsLeft <= 300) display.classList.add('warning');
    if (secondsLeft <= 0) { clearInterval(timerInterval); finalSubmit(); }
  }, 1000);
}

function switchSubject(subject) {
  currentSubject = subject;
  document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
  const idMap = {'English':'stab-english','General Knowledge':'stab-gk','Elementary Mathematics':'stab-maths'};
  document.getElementById(idMap[subject])?.classList.add('active');
  renderQuestions();
  renderPalette();
}

function renderQuestions() {
  const container = document.getElementById('questionArea');
  const questions = allQuestions.filter(q => q.subject === currentSubject);
  const globalOffset = allQuestions.filter(q => q.subject === 'English').length;

  container.innerHTML = questions.map((q, i) => {
    const globalIdx = allQuestions.indexOf(q);
    const qNum = globalIdx + 1;
    const selectedAns = answers[q.id] || '';
    const isMarked = marked[q.id] || false;

    return `<div class="question-card" id="qcard-${q.id}">
      <div class="q-number">Q${qNum} — ${q.topic || q.subject}</div>
      <div class="q-text">${q.question}</div>
      <div class="q-options">
        ${q.options.map(opt => {
          const letter = opt.charAt(0);
          let cls = 'q-option';
          if (selectedAns === letter) cls += ' selected';
          return `<button class="${cls}" onclick="selectAnswer('${q.id}','${letter}',this)">${opt}</button>`;
        }).join('')}
      </div>
      <div class="q-actions">
        <button class="btn-mark" onclick="toggleMark('${q.id}')">
          ${isMarked ? '🔴 Marked' : '🔖 Mark for Review'}
        </button>
        <button class="btn-clear" onclick="clearAnswer('${q.id}')">Clear</button>
      </div>
    </div>`;
  }).join('');
}

function selectAnswer(qId, letter, btn) {
  answers[qId] = letter;
  // Update UI for this question
  const card = document.getElementById(`qcard-${qId}`);
  if (card) {
    card.querySelectorAll('.q-option').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  }
  renderPalette();
  saveProgress();
}

function clearAnswer(qId) {
  delete answers[qId];
  renderQuestions();
  renderPalette();
}

function toggleMark(qId) {
  marked[qId] = !marked[qId];
  renderQuestions();
  renderPalette();
}

function renderPalette() {
  const questions = allQuestions.filter(q => q.subject === currentSubject);
  const grid = document.getElementById('paletteGrid');
  grid.innerHTML = questions.map((q, i) => {
    let cls = 'palette-btn';
    if (answers[q.id]) cls += ' answered';
    else if (marked[q.id]) cls += ' marked';
    const globalIdx = allQuestions.indexOf(q);
    return `<button class="${cls}" onclick="scrollToQ('${q.id}')" title="Q${globalIdx+1}">${globalIdx+1}</button>`;
  }).join('');

  const total = allQuestions.length;
  const answered = Object.keys(answers).length;
  const markedCount = Object.keys(marked).filter(k => marked[k]).length;
  document.getElementById('paletteSummary').innerHTML =
    `Answered: <span>${answered}</span> / ${total}<br>
     Marked: <span>${markedCount}</span><br>
     Unattempted: <span>${total - answered}</span>`;
}

function scrollToQ(qId) {
  document.getElementById(`qcard-${qId}`)?.scrollIntoView({behavior:'smooth', block:'start'});
}

function confirmSubmit() {
  const answered = Object.keys(answers).length;
  const total = allQuestions.length;
  document.getElementById('submitModalMsg').textContent =
    `You have answered ${answered} out of ${total} questions. ${total - answered} unattempted questions will not affect your score. Are you sure you want to submit?`;
  document.getElementById('submitModal').classList.remove('hidden');
}

function closeSubmitModal() {
  document.getElementById('submitModal').classList.add('hidden');
}

async function finalSubmit() {
  clearInterval(timerInterval);
  closeSubmitModal();

  let result;
  try {
    const res = await fetch(`${API}/mocktest/submit`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(answers)
    });
    result = await res.json();
  } catch (e) {
    // Calculate locally if API fails
    result = calculateLocally();
  }

  showResults(result);
  saveTestResult(result);
}

function calculateLocally() {
  const subjects = {
    'English': {correct:0, wrong:0, unattempted:0, score:0},
    'General Knowledge': {correct:0, wrong:0, unattempted:0, score:0},
    'Elementary Mathematics': {correct:0, wrong:0, unattempted:0, score:0}
  };
  for (const q of allQuestions) {
    const s = subjects[q.subject];
    const ans = answers[q.id] || '';
    if (!ans) { s.unattempted++; }
    else if (ans === q.answer) { s.correct++; s.score += 1; }
    else { s.wrong++; s.score -= 0.33; }
  }
  const total = Object.values(subjects).reduce((a,b) => a + b.score, 0);
  const tc = Object.values(subjects).reduce((a,b) => a + b.correct, 0);
  const tw = Object.values(subjects).reduce((a,b) => a + b.wrong, 0);
  const pct = Math.round((total/340)*10000)/100;
  let rank = pct >= 75 ? 'Top 5%' : pct >= 60 ? 'Top 15%' : pct >= 45 ? 'Top 30%' : pct >= 30 ? 'Top 50%' : 'Below 50%';
  return {
    total_score: Math.round(total*100)/100,
    max_score: 340,
    percentage: pct,
    total_correct: tc, total_wrong: tw,
    total_unattempted: 340 - tc - tw,
    negative_marks: Math.round(tw*0.33*100)/100,
    estimated_rank: rank,
    subject_breakdown: subjects
  };
}

function showResults(result) {
  document.getElementById('testScreen').classList.add('hidden');
  document.getElementById('resultsScreen').classList.remove('hidden');

  const bd = result.subject_breakdown || {};
  const subjects = [
    {name:'English', key:'English'},
    {name:'General Knowledge', key:'General Knowledge'},
    {name:'Mathematics', key:'Elementary Mathematics'}
  ];

  const subjectRows = subjects.map(s => {
    const d = bd[s.key] || {correct:0, wrong:0, unattempted:0, score:0};
    const maxQ = s.key === 'Elementary Mathematics' ? 100 : 120;
    const pct = Math.max(0, Math.round((d.score / maxQ) * 100));
    return `<div class="subject-row">
      <div>
        <div class="subject-name">${s.name}</div>
        <div class="subject-bar-wrap"><div class="subject-bar" style="width:${pct}%"></div></div>
      </div>
      <div class="subject-detail">✅ ${d.correct}</div>
      <div class="subject-detail">❌ ${d.wrong}</div>
      <div class="subject-detail">⭕ ${d.unattempted}</div>
      <div class="subject-score">${Math.round(d.score*100)/100} / ${maxQ}</div>
    </div>`;
  }).join('');

  document.getElementById('scorecardContent').innerHTML = `
    <div class="scorecard-top">
      <div class="scorecard-big">${result.total_score}</div>
      <div class="scorecard-max">out of ${result.max_score}</div>
      <div class="scorecard-pct">${result.percentage}%</div>
      <div class="scorecard-rank">🏅 ${result.estimated_rank}</div>
    </div>

    <div class="scorecard-stats">
      <div class="stat-box">
        <div class="stat-box-num green">${result.total_correct}</div>
        <div class="stat-box-label">Correct</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-num red">${result.total_wrong}</div>
        <div class="stat-box-label">Wrong</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-num grey">${result.total_unattempted}</div>
        <div class="stat-box-label">Unattempted</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-num red">-${result.negative_marks}</div>
        <div class="stat-box-label">Negative Marks</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-num" style="color:var(--gold)">${result.percentage}%</div>
        <div class="stat-box-label">Accuracy</div>
      </div>
      <div class="stat-box">
        <div class="stat-box-num" style="color:#64b5f6">${result.estimated_rank}</div>
        <div class="stat-box-label">Estimated Rank</div>
      </div>
    </div>

    <div class="subject-breakdown">
      <div class="subject-breakdown-header">Subject-wise Breakdown</div>
      ${subjectRows}
    </div>`;
}

function saveTestResult(result) {
  try {
    const prog = JSON.parse(localStorage.getItem('defenceprep_progress') || '{}');
    if (!prog.mockTests) prog.mockTests = [];
    prog.mockTests.push({
      date: new Date().toISOString(),
      score: result.total_score,
      max: result.max_score,
      percentage: result.percentage,
      correct: result.total_correct,
      wrong: result.total_wrong
    });
    prog.lastActivity = new Date().toISOString();
    localStorage.setItem('defenceprep_progress', JSON.stringify(prog));
  } catch(e) {}
}

function saveProgress() {
  try {
    const prog = JSON.parse(localStorage.getItem('defenceprep_progress') || '{}');
    prog.lastActivity = new Date().toISOString();
    localStorage.setItem('defenceprep_progress', JSON.stringify(prog));
  } catch(e) {}
}

function retakeTest() {
  answers = {};
  marked = {};
  secondsLeft = 7200;
  currentSubject = 'English';
  document.getElementById('resultsScreen').classList.add('hidden');
  document.getElementById('setupScreen').classList.remove('hidden');
}
