const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';
const STORAGE_KEY = 'defenceprep_evening_tests';
const DAY_TOPICS = ['English','Elementary Mathematics','General Knowledge','','General Knowledge','','Elementary Mathematics'];

let etQuestions = [], etIndex = 0, etAnswers = {}, etCorrect = 0, etTimer = null, etSeconds = 1800;

// ── INIT ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  setupTodayInfo();
});

function getTodayKey() { return new Date().toISOString().slice(0,10); }
function getHistory() { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
function saveHistory(h) { localStorage.setItem(STORAGE_KEY, JSON.stringify(h)); }

function loadStats() {
  const history = getHistory();
  const streak = calcStreak(history);
  document.getElementById('streakNum').textContent = streak;
  document.getElementById('totalTestsNum').textContent = history.length;
  if (history.length) {
    const avg = Math.round(history.reduce((s,t) => s + t.score, 0) / history.length);
    document.getElementById('avgScoreNum').textContent = avg + '%';
  }
  const today = history.find(t => t.date === getTodayKey());
  document.getElementById('todayStatusNum').textContent = today ? today.score + '%' : 'Pending';
  if (today) { document.getElementById('alreadyDone').classList.remove('hidden'); }
}

function calcStreak(history) {
  if (!history.length) return 0;
  let streak = 0;
  const today = new Date(); today.setHours(0,0,0,0);
  for (let i = 0; i < 30; i++) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0,10);
    if (history.find(t => t.date === key)) streak++;
    else if (i > 0) break;
  }
  return streak;
}

function setupTodayInfo() {
  const day = new Date().getDay();
  const topicNames = ['GK Special','English Focus','Maths Focus','GK + Defence','Mixed','Defence Special','Full Revision'];
  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  document.getElementById('todayBadge').textContent = `📅 ${dayNames[day]} — ${topicNames[day]}`;
  document.getElementById('todayInfo').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;text-align:center">
      <div style="background:rgba(201,168,76,0.08);border-radius:8px;padding:1rem;border:1px solid rgba(201,168,76,0.15)">
        <div style="color:var(--gold-light);font-size:1.5rem;font-weight:700">20</div>
        <div style="color:#888;font-size:0.8rem">Questions</div>
      </div>
      <div style="background:rgba(201,168,76,0.08);border-radius:8px;padding:1rem;border:1px solid rgba(201,168,76,0.15)">
        <div style="color:var(--gold-light);font-size:1.5rem;font-weight:700">30 min</div>
        <div style="color:#888;font-size:0.8rem">Time Limit</div>
      </div>
      <div style="background:rgba(201,168,76,0.08);border-radius:8px;padding:1rem;border:1px solid rgba(201,168,76,0.15)">
        <div style="color:var(--gold-light);font-size:1.5rem;font-weight:700">${topicNames[day]}</div>
        <div style="color:#888;font-size:0.8rem">Focus</div>
      </div>
    </div>`;
}

async function startEveningTest() {
  const day = new Date().getDay();
  const subject = DAY_TOPICS[day] || '';
  let url = `${API}/cds/pyq?`;
  if (subject) url += `subject=${encodeURIComponent(subject)}&`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    const seed = parseInt(getTodayKey().replace(/-/g,'')) % 1000;
    const shuffled = data.questions.sort((a,b) => ((a.id*seed)%100) - ((b.id*seed)%100));
    etQuestions = shuffled.slice(0, 20);
    if (etQuestions.length < 5) { alert('Not enough questions. Try again.'); return; }
    etIndex = 0; etAnswers = {}; etCorrect = 0; etSeconds = 1800;
    document.getElementById('etSetup').classList.add('hidden');
    document.getElementById('etQuiz').classList.remove('hidden');
    startEtTimer();
    renderEtQuestion();
  } catch(e) { alert('Could not load questions. Check backend.'); }
}

function startEtTimer() {
  clearInterval(etTimer);
  etTimer = setInterval(() => {
    etSeconds--;
    const m = Math.floor(etSeconds/60).toString().padStart(2,'0');
    const s = (etSeconds%60).toString().padStart(2,'0');
    document.getElementById('etTimer').textContent = `⏱ ${m}:${s}`;
    if (etSeconds <= 0) { clearInterval(etTimer); submitET(); }
  }, 1000);
}

function renderEtQuestion() {
  const total = etQuestions.length;
  if (etIndex >= total) { submitET(); return; }
  const q = etQuestions[etIndex];

  document.getElementById('etProgress').style.width = (etIndex / total * 100) + '%';
  document.getElementById('etQCounter').textContent = `Q ${etIndex + 1} / ${total}`;
  document.getElementById('etCorrect').textContent  = `✅ ${etCorrect} correct`;

  document.getElementById('etQuestion').innerHTML = `
    <div class="et-question-area">

      <div class="et-q-meta">
        <span class="et-badge et-badge-year">📅 ${q.year}</span>
        <span class="et-badge et-badge-paper">Paper ${q.paper || 'I'}</span>
        <span class="et-badge et-badge-topic">${q.topic || ''}</span>
        <span class="et-badge et-badge-subj">${q.subject || ''}</span>
      </div>

      <div class="et-q-number">Question ${etIndex + 1} of ${total}</div>
      <div class="et-q-text">${q.question}</div>

      <div class="et-q-options">
        ${q.options.map((opt, i) => `
          <button class="et-opt"
            onclick="selectEtAnswer(${q.id},'${opt.replace(/'/g,"\\'")}','${q.answer.replace(/'/g,"\\'")}',this,'${(q.explanation||'').replace(/'/g,"\\'")}')">
            <span class="et-opt-label">${['A','B','C','D'][i]}</span>
            <span class="et-opt-text">${opt}</span>
          </button>`).join('')}
      </div>

      <div id="et-exp" class="et-explanation" style="display:none"></div>

      <div id="et-next" style="display:none;margin-top:1.2rem">
        <button class="btn btn-primary" onclick="etNextQ()" style="padding:12px 28px">
          ${etIndex + 1 < etQuestions.length ? 'Next Question →' : 'Finish & See Results →'}
        </button>
      </div>
    </div>`;
}

function selectEtAnswer(qid, selected, correct, btn, explanation) {
  // Disable all options
  btn.closest('.et-q-options').querySelectorAll('.et-opt').forEach(b => {
    b.disabled = true;
    if (b.querySelector('.et-opt-text')?.textContent.trim() === correct) {
      b.classList.add('correct');
    }
  });
  if (selected !== correct) btn.classList.add('wrong');
  else { etCorrect++; }

  // Show explanation
  const expEl = document.getElementById('et-exp');
  expEl.innerHTML = `<span style="color:var(--gold-light);font-weight:600">💡 Explanation:</span> ${explanation}`;
  expEl.style.display = 'block';

  // Show next button
  document.getElementById('et-next').style.display = 'block';

  etAnswers[qid] = selected === correct;
  document.getElementById('etCorrect').textContent = `✅ ${etCorrect} correct`;
}

function etNextQ() { etIndex++; renderEtQuestion(); }

function submitET() {
  clearInterval(etTimer);
  const total = etQuestions.length;
  const score = Math.round(etCorrect / total * 100);
  const history = getHistory();
  const todayRecord = { date: getTodayKey(), score, correct: etCorrect, total, subject: DAY_TOPICS[new Date().getDay()] || 'Mixed' };
  const existing = history.findIndex(t => t.date === getTodayKey());
  if (existing >= 0) history[existing] = todayRecord; else history.push(todayRecord);
  saveHistory(history);
  document.getElementById('etQuiz').classList.add('hidden');
  document.getElementById('etResults').classList.remove('hidden');
  const streak = calcStreak(history);
  const level = score>=80?'🎖️ Excellent!':score>=60?'👍 Good':score>=40?'📚 Average':'💪 Keep Going';
  document.getElementById('etResults').innerHTML = `
    <div style="text-align:center;margin-bottom:2rem">
      <div style="font-family:Rajdhani,sans-serif;font-size:4rem;font-weight:700;color:var(--gold)">${score}%</div>
      <div style="color:var(--gold-light);font-size:1.2rem;margin:0.5rem 0">${level}</div>
      <div style="color:#888">${etCorrect}/${total} correct</div>
      ${streak>1?`<div style="color:var(--gold-light);font-size:1rem;margin-top:0.5rem">🔥 ${streak} day streak! Keep it up!</div>`:''}
    </div>
    <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
      <a href="cds.html" class="btn btn-primary">Practice More PYQs</a>
      <button class="btn btn-outline" onclick="showHistory()">View History</button>
      <a href="mentor.html" class="btn btn-outline">AI Mentor Analysis</a>
    </div>`;
  loadStats();
}

function showHistory() {
  const history = getHistory().reverse();
  document.getElementById('historySection').classList.remove('hidden');
  document.getElementById('historyContent').innerHTML = history.length ?
    `<table style="width:100%;border-collapse:collapse;font-size:0.88rem">
      <thead><tr style="border-bottom:1px solid rgba(255,255,255,0.1)">
        <th style="padding:8px;color:#666;text-align:left">Date</th>
        <th style="padding:8px;color:#666">Score</th>
        <th style="padding:8px;color:#666">Correct</th>
        <th style="padding:8px;color:#666">Subject</th>
      </tr></thead>
      <tbody>${history.map(t => `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.05)">
          <td style="padding:8px;color:#ccc">${t.date}</td>
          <td style="padding:8px;text-align:center">
            <span style="color:${t.score>=70?'var(--green)':t.score>=50?'var(--gold)':'var(--red)'};font-weight:700">${t.score}%</span>
          </td>
          <td style="padding:8px;color:#888;text-align:center">${t.correct}/${t.total}</td>
          <td style="padding:8px;color:#888">${t.subject||'Mixed'}</td>
        </tr>`).join('')}
      </tbody></table>` :
    '<p style="color:#555">No test history yet.</p>';
  document.getElementById('historySection').scrollIntoView({behavior:'smooth'});
}
