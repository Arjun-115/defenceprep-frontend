const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

const STORAGE_KEY = 'defenceprep_progress';
const ALL_TOPICS = [
  {name:'Idioms & Phrases', subject:'English'},
  {name:'Vocabulary', subject:'English'},
  {name:'Grammar', subject:'English'},
  {name:'Comprehension', subject:'English'},
  {name:'Figure of Speech', subject:'English'},
  {name:'Sentence Correction', subject:'English'},
  {name:'Arithmetic', subject:'Mathematics'},
  {name:'Algebra', subject:'Mathematics'},
  {name:'Geometry', subject:'Mathematics'},
  {name:'Trigonometry', subject:'Mathematics'},
  {name:'Mensuration', subject:'Mathematics'},
  {name:'Statistics', subject:'Mathematics'},
  {name:'History', subject:'GK'},
  {name:'Geography', subject:'GK'},
  {name:'Polity', subject:'GK'},
  {name:'Defence', subject:'GK'},
  {name:'Science', subject:'GK'},
  {name:'Current Affairs', subject:'GK'},
];

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

function loadProgress() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : {};
}

// Build topic accuracy from cds.js answer storage
function getTopicAccuracy(prog) {
  const answers = prog.answers || {};
  const topicStats = {};

  for (const [qId, result] of Object.entries(answers)) {
    const topic = result.topic || 'Unknown';
    const subject = result.subject || 'Unknown';
    if (!topicStats[topic]) topicStats[topic] = {topic, subject, correct:0, wrong:0};
    if (result.correct) topicStats[topic].correct++;
    else topicStats[topic].wrong++;
  }

  // Also merge from mock tests if present
  const mockAnswers = prog.mockAnswers || {};
  for (const [qId, result] of Object.entries(mockAnswers)) {
    const topic = result.topic || 'Unknown';
    const subject = result.subject || 'Unknown';
    if (!topicStats[topic]) topicStats[topic] = {topic, subject, correct:0, wrong:0};
    if (result.correct) topicStats[topic].correct++;
    else topicStats[topic].wrong++;
  }

  return topicStats;
}

function calcStreak(prog) {
  const activity = prog.activityDays || [];
  if (!activity.length) return 0;

  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const lastDay = activity[activity.length - 1];

  if (lastDay !== today && lastDay !== yesterday) return 0;

  let streak = 1;
  for (let i = activity.length - 2; i >= 0; i--) {
    const curr = new Date(activity[i + 1]);
    const prev = new Date(activity[i]);
    const diff = (curr - prev) / 86400000;
    if (diff <= 1.5) streak++;
    else break;
  }
  return streak;
}

function recordTodayActivity(prog) {
  const today = new Date().toDateString();
  if (!prog.activityDays) prog.activityDays = [];
  if (!prog.activityDays.includes(today)) {
    prog.activityDays.push(today);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
  }
}

function getWeeklyAccuracy(prog) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const key = d.toDateString();
    const label = d.toLocaleDateString('en-IN', {weekday:'short'});
    const dayData = (prog.dailyStats || {})[key] || {correct:0, total:0};
    const pct = dayData.total > 0 ? Math.round((dayData.correct / dayData.total) * 100) : 0;
    days.push({label, pct, isToday: i === 0});
  }
  return days;
}

function renderPage() {
  const prog = loadProgress();
  recordTodayActivity(prog);

  const topicStats = getTopicAccuracy(prog);
  const streak = calcStreak(prog);
  const weeklyData = getWeeklyAccuracy(prog);
  const mockTests = prog.mockTests || [];

  // Stats row
  const totalAttempts = Object.values(topicStats).reduce((a,b) => a + b.correct + b.wrong, 0);
  const totalCorrect = Object.values(topicStats).reduce((a,b) => a + b.correct, 0);
  const overallAcc = totalAttempts > 0 ? Math.round((totalCorrect/totalAttempts)*100) : 0;
  const topicsCovered = Object.keys(topicStats).length;
  const avgMockScore = mockTests.length > 0 ? Math.round(mockTests.reduce((a,b) => a + b.percentage, 0) / mockTests.length) : 0;

  document.getElementById('statsRow').innerHTML = [
    {num: totalAttempts, label: 'Questions Attempted'},
    {num: `${overallAcc}%`, label: 'Overall Accuracy'},
    {num: streak, label: 'Day Streak 🔥'},
    {num: mockTests.length, label: 'Mock Tests Taken'},
    {num: topicsCovered, label: 'Topics Covered'},
    {num: avgMockScore ? `${avgMockScore}%` : '—', label: 'Avg Mock Score'},
  ].map(s => `<div class="stat-tile"><div class="stat-tile-num">${s.num}</div><div class="stat-tile-label">${s.label}</div></div>`).join('');

  // Streak
  document.getElementById('streakNumber').textContent = streak;
  document.getElementById('streakMsg').textContent = streak >= 7 ? '🎉 Excellent! Keep going!' :
    streak >= 3 ? '💪 Great consistency!' : streak > 0 ? '📚 Keep studying daily!' : 'Start studying to build your streak!';

  // Weekly chart
  const maxPct = Math.max(...weeklyData.map(d => d.pct), 1);
  document.getElementById('weeklyChart').innerHTML = weeklyData.map(d => `
    <div class="chart-bar-wrap">
      <div class="chart-bar-pct">${d.pct}%</div>
      <div class="chart-bar ${d.isToday ? 'today' : ''}" style="height:${Math.round((d.pct/100)*120)}px;min-height:4px"></div>
    </div>`).join('');
  document.getElementById('chartLabels').innerHTML = weeklyData.map(d =>
    `<div class="chart-label">${d.label}</div>`).join('');

  // Mock test history
  const mtHtml = mockTests.length === 0
    ? `<div class="empty-msg">No mock tests taken yet. <a href="mocktest.html" style="color:var(--gold)">Take one now →</a></div>`
    : [...mockTests].reverse().slice(0, 8).map(mt => {
      const d = new Date(mt.date);
      const pctClass = mt.percentage >= 60 ? 'good' : mt.percentage >= 40 ? 'avg' : 'low';
      return `<div class="mock-test-row">
        <div>
          <div class="mock-test-date">${d.toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}</div>
          <div style="font-size:0.8rem;color:var(--text-light)">✅ ${mt.correct} correct • ❌ ${mt.wrong} wrong</div>
        </div>
        <div class="mock-test-score">${mt.score} / ${mt.max}</div>
        <div class="mock-test-pct ${pctClass}">${mt.percentage}%</div>
      </div>`;
    }).join('');
  document.getElementById('mockTestHistory').innerHTML = mtHtml;

  // Mastered/weak topics
  const mastered = [], weak = [], ok = [];
  for (const [t, s] of Object.entries(topicStats)) {
    const total = s.correct + s.wrong;
    const acc = total > 0 ? s.correct / total : 0;
    if (total >= 5 && acc >= 0.7) mastered.push({...s, acc});
    else if (total >= 3 && acc < 0.4) weak.push({...s, acc});
    else if (total > 0) ok.push({...s, acc});
  }

  document.getElementById('masteredTopics').innerHTML = mastered.length
    ? mastered.map(t => `<span class="topic-pill mastered">✅ ${t.topic} (${Math.round(t.acc*100)}%)</span>`).join('')
    : `<div class="empty-msg">Answer 5+ questions per topic to see mastered topics.</div>`;

  document.getElementById('weakTopics').innerHTML = weak.length
    ? weak.map(t => `<span class="topic-pill weak">⚠️ ${t.topic} (${Math.round(t.acc*100)}%)</span>`).join('')
    : `<div class="empty-msg">No weak topics found yet — keep practicing!</div>`;

  renderTopicTable('all');
}

let allTopicData = [];

function renderTopicTable(filter) {
  const prog = loadProgress();
  const topicStats = getTopicAccuracy(prog);

  // Merge with ALL_TOPICS defaults
  const data = ALL_TOPICS.map(t => {
    const stat = topicStats[t.name] || {correct:0, wrong:0};
    const total = stat.correct + stat.wrong;
    const acc = total > 0 ? Math.round((stat.correct/total)*100) : 0;
    return {...t, correct: stat.correct, wrong: stat.wrong, total, acc};
  });

  allTopicData = data;
  const filtered = filter === 'all' ? data : data.filter(t => t.subject === filter);

  if (!filtered.length) {
    document.getElementById('topicTable').innerHTML = '<div class="empty-msg">No topics found.</div>';
    return;
  }

  document.getElementById('topicTable').innerHTML = `<table class="topic-table">
    <thead>
      <tr>
        <th>Topic</th>
        <th>Subject</th>
        <th>Attempted</th>
        <th>Correct</th>
        <th>Accuracy</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      ${filtered.map(t => {
        const barColor = t.acc >= 70 ? '#28a745' : t.acc >= 40 ? '#c9a84c' : '#dc3545';
        const status = t.total === 0 ? '—' : t.acc >= 70 ? '✅ Mastered' : t.acc >= 40 ? '🟡 Improving' : '⚠️ Needs Work';
        return `<tr>
          <td>${t.name}</td>
          <td>${t.subject}</td>
          <td>${t.total}</td>
          <td>${t.correct}</td>
          <td>
            <div class="acc-bar-wrap">
              <div class="acc-bar" style="width:${t.acc}%;background:${barColor}"></div>
            </div>
            <div style="font-size:0.75rem;color:var(--text-light);margin-top:2px">${t.total > 0 ? t.acc + '%' : 'No data'}</div>
          </td>
          <td>${status}</td>
        </tr>`;
      }).join('')}
    </tbody>
  </table>`;
}

function filterTopics(filter, btn) {
  document.querySelectorAll('.tftab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTopicTable(filter);
}

function resetProgress() {
  if (confirm('This will permanently delete all your progress data. Are you sure?')) {
    localStorage.removeItem(STORAGE_KEY);
    renderPage();
  }
}

renderPage();
