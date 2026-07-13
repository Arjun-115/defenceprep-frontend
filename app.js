const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

// ===== NAV =====
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Active nav on scroll
window.addEventListener('scroll', () => {
  const sections = ['home','exams','pyq','ssb','learning'];
  const scrollY = window.scrollY + 80;
  sections.forEach(id => {
    const el = document.getElementById(id);
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!el || !link) return;
    if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

// ===== EXAMS =====
async function loadExams() {
  try {
    const res = await fetch(`${API}/exams/`);
    const data = await res.json();
    const grid = document.getElementById('examGrid');
    grid.innerHTML = data.exams.map(e => `
      <div class="exam-card" onclick="openExamModal('${e.id}')">
        <div class="exam-icon">${e.icon}</div>
        <div class="exam-name">${e.name}</div>
        <div class="exam-full">${e.full_name}</div>
        <div class="exam-desc">${e.description}</div>
        <span class="exam-tag">View Details →</span>
      </div>
    `).join('');
  } catch (e) {
    document.getElementById('examGrid').innerHTML =
      '<p style="color:#888;text-align:center;grid-column:1/-1">Could not load exams. Make sure the backend is running.</p>';
  }
}

async function openExamModal(examId) {
  // CDS gets its own dedicated prep page
  if (examId === 'cds') { window.location.href = 'cds.html'; return; }
  const res = await fetch(`${API}/exams/${examId}`);
  const e = await res.json();
  document.getElementById('modalContent').innerHTML = `
    <div style="text-align:center;margin-bottom:1.5rem">
      <div style="font-size:3rem">${e.icon}</div>
      <h2 style="font-family:Rajdhani,sans-serif;font-size:2rem;color:var(--olive-dark)">${e.name}</h2>
      <p style="color:var(--text-light)">${e.full_name}</p>
    </div>
    <p style="margin-bottom:1rem;line-height:1.7">${e.description}</p>
    <div style="background:var(--cream);padding:1rem;border-radius:8px;margin-bottom:1rem">
      <strong>Eligibility:</strong> ${e.eligibility}
    </div>
    <div>
      <strong>Syllabus:</strong>
      <ul style="margin-top:0.5rem;padding-left:1.2rem">
        ${e.syllabus.map(s => `<li style="margin-bottom:0.3rem">${s}</li>`).join('')}
      </ul>
    </div>
    <div style="margin-top:1.5rem;display:flex;gap:0.8rem;flex-wrap:wrap">
      <a href="#pyq" onclick="closeModal();document.getElementById('pyqExamFilter').value='${e.id}';loadPYQ()" class="btn btn-primary">Practice PYQs →</a>
      <a href="#learning" onclick="closeModal()" class="btn btn-outline">Get Study Plan</a>
    </div>
  `;
  document.getElementById('examModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('examModal').classList.add('hidden');
}

// ===== PYQ =====
let pyqAnswers = {};
let pyqTotal = 0;

async function loadPYQ() {
  pyqAnswers = {};
  pyqTotal = 0;
  document.getElementById('quizScore').classList.add('hidden');
  document.getElementById('pyqActions').classList.add('hidden');

  const exam = document.getElementById('pyqExamFilter').value;
  const year = document.getElementById('pyqYearFilter').value;
  let url = `${API}/pyq/?`;
  if (exam) url += `exam=${exam}&`;
  if (year) url += `year=${year}&`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    pyqTotal = data.questions.length;

    if (pyqTotal === 0) {
      document.getElementById('pyqContainer').innerHTML =
        '<p style="color:#888;text-align:center">No questions found for this filter.</p>';
      return;
    }

    document.getElementById('pyqContainer').innerHTML = data.questions.map((q, i) => `
      <div class="pyq-card" id="pyq-card-${q.id}">
        <div class="pyq-meta">
          <span class="pyq-tag">${q.exam.toUpperCase()}</span>
          <span class="pyq-tag">${q.year}</span>
          <span class="pyq-tag">${q.subject}</span>
        </div>
        <div class="pyq-question">Q${i+1}. ${q.question}</div>
        <div class="pyq-options">
          ${q.options.map(opt => `
            <button class="pyq-option" onclick="selectAnswer(${q.id}, '${opt.replace(/'/g,"\\'")}', '${q.answer.replace(/'/g,"\\'")}', this)">
              ${opt}
            </button>
          `).join('')}
        </div>
        <div class="pyq-explanation hidden" id="exp-${q.id}">
          💡 ${q.explanation}
        </div>
      </div>
    `).join('');

    document.getElementById('pyqActions').classList.remove('hidden');
  } catch (err) {
    document.getElementById('pyqContainer').innerHTML =
      '<p style="color:#f07080;text-align:center">Backend not reachable. Please start the server.</p>';
  }
}

function selectAnswer(qid, selected, correct, btn) {
  const card = document.getElementById(`pyq-card-${qid}`);
  if (card.classList.contains('answered')) return;
  card.classList.add('answered');

  card.querySelectorAll('.pyq-option').forEach(b => {
    b.disabled = true;
    if (b.textContent.trim() === correct) b.classList.add('correct');
  });

  if (selected !== correct) btn.classList.add('wrong');
  else pyqAnswers[qid] = true;

  document.getElementById(`exp-${qid}`).classList.remove('hidden');
}

function submitQuiz() {
  const correct = Object.keys(pyqAnswers).length;
  const score = pyqTotal > 0 ? Math.round(correct / pyqTotal * 100) : 0;
  let level = score >= 80 ? 'Excellent 🎖️' : score >= 60 ? 'Good 👍' : score >= 40 ? 'Average 📚' : 'Keep Trying 💪';

  document.getElementById('quizScore').classList.remove('hidden');
  document.getElementById('quizScore').innerHTML = `
    <div class="score-big">${score}%</div>
    <div style="color:var(--gold-light);font-size:1.1rem;margin:0.5rem 0">${level}</div>
    <div style="color:#888">${correct} correct out of ${pyqTotal} questions</div>
  `;
  document.getElementById('pyqActions').classList.add('hidden');
  document.getElementById('quizScore').scrollIntoView({ behavior: 'smooth' });
}

// ===== SSB =====
let ssbData = { stages: null, olq: null, tips: null };

async function loadSSB() {
  try {
    const [stagesRes, olqRes, tipsRes] = await Promise.all([
      fetch(`${API}/ssb/stages`),
      fetch(`${API}/ssb/olq`),
      fetch(`${API}/ssb/tips`)
    ]);
    ssbData.stages = await stagesRes.json();
    ssbData.olq = await olqRes.json();
    ssbData.tips = await tipsRes.json();
    showSSBTab('stages');
  } catch (e) {
    document.getElementById('ssbContent').innerHTML =
      '<p style="color:#888">Could not load SSB data. Ensure backend is running.</p>';
  }
}

function showSSBTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');

  const content = document.getElementById('ssbContent');
  if (tab === 'stages' && ssbData.stages) {
    content.innerHTML = ssbData.stages.stages.map(s => `
      <div class="ssb-stage">
        <div class="ssb-stage-header">
          <div class="ssb-stage-num">${s.stage}</div>
          <div>
            <div class="ssb-stage-name">${s.name}</div>
            <div class="ssb-stage-day">${s.duration}</div>
          </div>
        </div>
        <div class="ssb-tests">
          ${s.tests.map(t => `
            <div class="ssb-test">
              <strong>${t.name}</strong> — ${t.description}
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  } else if (tab === 'olq' && ssbData.olq) {
    content.innerHTML = `
      <div class="olq-grid">
        ${ssbData.olq.olqs.map(o => `
          <div class="olq-card">
            <div class="olq-name">⭐ ${o.name}</div>
            <div class="olq-desc">${o.description}</div>
          </div>
        `).join('')}
      </div>`;
  } else if (tab === 'tips' && ssbData.tips) {
    content.innerHTML = `
      <ul class="tips-list">
        ${ssbData.tips.tips.map(t => `<li class="tip-item">${t}</li>`).join('')}
      </ul>`;
  }
}

// ===== LEARNING =====
async function loadStudyPlan(examId) {
  try {
    const res = await fetch(`${API}/learning/study-plan/${examId}`);
    const data = await res.json();
    document.getElementById('studyPlanContent').innerHTML = `
      <h4 style="color:var(--gold-light);margin-bottom:1rem">${data.exam} — ${data.duration_weeks}-Week Plan</h4>
      ${data.weekly_plan.map(w => `
        <div class="study-week">
          <div>
            <div class="week-label">Week ${w.week}</div>
            <div class="week-focus">${w.focus}</div>
          </div>
          <div class="week-hours">${w.hours_per_day}h/day</div>
        </div>
      `).join('')}
    `;
  } catch (e) {
    document.getElementById('studyPlanContent').innerHTML =
      '<p style="color:#888">Could not load study plan.</p>';
  }
}

async function loadDailyChallenge() {
  // First try current affairs API
  try {
    const res = await fetch(`${API}/currentaffairs/today`);
    const q = await res.json();
    if (q && q.question) {
      document.getElementById('dailyChallenge').innerHTML = `
        <div style="font-size:0.75rem;color:var(--gold);text-transform:uppercase;letter-spacing:1px;margin-bottom:0.5rem">📰 ${q.category} · ${q.date}</div>
        <div class="challenge-question">${q.question}</div>
        <div class="challenge-options" id="challengeOpts">
          ${q.options.map(opt => `
            <button class="challenge-option" onclick="answerChallengeDC('${opt.charAt(0)}', '${q.answer}', this, '${(q.explanation||'').replace(/'/g,"\\'")}')">
              ${opt}
            </button>
          `).join('')}
        </div>
        <div id="challengeExp" class="pyq-explanation hidden"></div>
        <div style="margin-top:0.8rem;font-size:0.8rem;color:#666">Source: ${q.source || 'DefencePrep AI'}</div>
      `;
      return;
    }
  } catch(e) {}

  // Fallback to learning daily challenge
  try {
    const res = await fetch(`${API}/learning/daily-challenge`);
    const q = await res.json();
    document.getElementById('dailyChallenge').innerHTML = `
      <div class="challenge-question">${q.question}</div>
      <div class="challenge-options" id="challengeOpts">
        ${q.options.map(opt => `
          <button class="challenge-option" onclick="answerChallenge('${opt.replace(/'/g,"\\'")}', '${q.answer.replace(/'/g,"\\'")}', this, '${q.explanation.replace(/'/g,"\\'")}')">
            ${opt}
          </button>
        `).join('')}
      </div>
      <div id="challengeExp" class="pyq-explanation hidden"></div>
      <div style="margin-top:0.8rem;font-size:0.8rem;color:#666">Topic: ${q.topic} · ${q.difficulty}</div>
    `;
  } catch (e) {
    document.getElementById('dailyChallenge').innerHTML = '<p style="color:#888">Could not load challenge.</p>';
  }
}

function answerChallengeDC(selectedLetter, correctLetter, btn, explanation) {
  const opts = document.getElementById('challengeOpts');
  opts.querySelectorAll('.challenge-option').forEach(b => {
    b.disabled = true;
    if (b.textContent.trim().charAt(0) === correctLetter) b.classList.add('correct');
  });
  if (selectedLetter !== correctLetter) btn.classList.add('wrong');
  const exp = document.getElementById('challengeExp');
  exp.textContent = '💡 ' + explanation;
  exp.classList.remove('hidden');
}

function answerChallenge(selected, correct, btn, explanation) {
  const opts = document.getElementById('challengeOpts');
  opts.querySelectorAll('.challenge-option').forEach(b => {
    b.disabled = true;
    if (b.textContent.trim() === correct) b.classList.add('correct');
  });
  if (selected !== correct) btn.classList.add('wrong');
  const exp = document.getElementById('challengeExp');
  exp.textContent = '💡 ' + explanation;
  exp.classList.remove('hidden');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadExams();
  loadPYQ();
  loadSSB();
  loadDailyChallenge();
});
