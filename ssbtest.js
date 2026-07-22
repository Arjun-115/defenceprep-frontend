// Fisher-Yates shuffle to randomise answer positions
function shuffleOptions(q) {
  const opts = [...q.options];
  const correct = q.answer;
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return { ...q, options: opts, answer: correct };
}

const TAT_IMAGES = [
  "A young man standing at a crossroads, looking at two different paths in a forest.",
  "A group of soldiers advancing through difficult terrain under heavy rain.",
  "A student studying late at night surrounded by books and notes.",
  "A leader addressing a group of people in an open field.",
  "Two people arguing near a damaged vehicle on a highway.",
  "A rescue worker helping someone out of a flooded area.",
  "A young officer receiving orders from his superior.",
  "A village scene with people struggling during a flood.",
  "A person sitting alone on a mountain peak at dawn.",
  "A team working together to build something large.",
  "An elderly person being helped by a young soldier.",
  "(Blank image — write a story on any theme of your choice)"
];

const WAT_WORDS = [
  "Courage","Nation","Duty","Leader","Fear","Victory","Sacrifice","Honour","Challenge","Team",
  "Enemy","Discipline","Failure","Ambition","War","Peace","Struggle","Justice","Power","Trust",
  "Mission","Crisis","Hero","Soldier","Loyalty","Pride","Training","Order","Obstacle","Success",
  "Decision","Danger","Care","Hope","Service","Battle","Goal","Patience","Energy","Resilience",
  "Command","Support","Risk","Action","Weapon","Strategy","Winning","Endurance","Friendship","Responsibility"
];

const SRT_SITUATIONS = [
  "You are the captain of a cricket team. Your best player refuses to follow your strategy.",
  "While trekking with friends, one member sprains an ankle 10km from the base camp.",
  "You discover that your colleague has been submitting wrong reports to the senior officer.",
  "A fire breaks out in the hostel at midnight. Most people are asleep.",
  "Your patrol encounters a civilian injured in a minefield. You have no medical supplies.",
  "During an exam, you see your best friend cheating next to you.",
  "You are leading a group and half the members want to turn back due to bad weather.",
  "You receive an urgent order but your vehicle breaks down 5km from the destination.",
  "A child is drowning in a fast-flowing river. You are not a strong swimmer.",
  "Your senior gives you an order that you believe is incorrect and could cause harm.",
  "You are in a market when a fight breaks out between two large groups.",
  "Your team is exhausted but the mission requires 8 more hours of effort.",
  "You find a wallet with ₹50,000 cash and ID cards near a railway station.",
  "A fellow cadet is struggling with training and is about to be dismissed.",
  "You are lost in a jungle with your team with only 2 hours of daylight left.",
];

const PPDT_IMAGE = "A hazy picture showing an open field. There appear to be 2-3 figures. The lighting suggests either early morning or evening. The mood of the figures seems energetic. There may be some object or structure in the background.";

// STATE
let testType = '';
let currentIndex = 0;
let responses = [];
let timerInterval = null;
let secondsLeft = 0;
let testStartTime = null;

function startTest(type) {
  testType = type;
  currentIndex = 0;
  responses = [];
  document.querySelector('.ssb-test-nav').classList.add('hidden');
  document.getElementById('testArea').classList.remove('hidden');
  document.getElementById('testResults').classList.add('hidden');

  const titles = { tat:'TAT — Thematic Apperception Test', wat:'WAT — Word Association Test',
    srt:'SRT — Situation Reaction Test', ppdt:'PPDT — Picture Perception Test' };
  document.getElementById('testTitle').textContent = titles[type];
  renderTestItem();
}

function renderTestItem() {
  clearInterval(timerInterval);
  const content = document.getElementById('testContent');

  if (testType === 'tat') {
    if (currentIndex >= TAT_IMAGES.length) { finishTest(); return; }
    const total = TAT_IMAGES.length;
    document.getElementById('testProgressFill').style.width = (currentIndex/total*100)+'%';
    secondsLeft = 240; // 4 minutes
    content.innerHTML = `
      <div class="test-prompt">
        <div class="prompt-num">Image ${currentIndex+1} of ${total}</div>
        <div class="prompt-text">${TAT_IMAGES[currentIndex]}</div>
      </div>
      <div style="color:#888;font-size:0.85rem;margin-bottom:0.8rem">Write a story about this picture. Include: Background, What is happening now, What will happen next.</div>
      <textarea class="test-textarea" id="testInput" placeholder="Write your story here..."></textarea>
      <div class="test-nav-btns">
        <button class="btn btn-primary" onclick="nextItem()">Next Image →</button>
        <span style="color:#666;font-size:0.82rem;align-self:center">OLQ Tip: Ensure your hero faces a challenge and resolves it positively.</span>
      </div>`;
    startCountdown(secondsLeft);
  } else if (testType === 'wat') {
    if (currentIndex >= WAT_WORDS.length) { finishTest(); return; }
    secondsLeft = 15;
    document.getElementById('testProgressFill').style.width = (currentIndex/WAT_WORDS.length*100)+'%';
    content.innerHTML = `
      <div class="wat-word-display">
        <div style="color:#888;font-size:0.85rem">Word ${currentIndex+1} of ${WAT_WORDS.length}</div>
        <div class="wat-word">${WAT_WORDS[currentIndex]}</div>
        <div style="color:#888;font-size:0.85rem;margin-bottom:1rem">Write the first sentence that comes to your mind</div>
      </div>
      <textarea class="test-textarea" id="testInput" placeholder="Write a sentence..." style="min-height:80px;text-align:center"></textarea>
      <div class="test-nav-btns" style="justify-content:center">
        <button class="btn btn-primary" onclick="nextItem()">Next Word →</button>
      </div>`;
    document.getElementById('testInput').focus();
    startCountdown(secondsLeft, true);
  } else if (testType === 'srt') {
    if (currentIndex >= SRT_SITUATIONS.length) { finishTest(); return; }
    secondsLeft = 30;
    document.getElementById('testProgressFill').style.width = (currentIndex/SRT_SITUATIONS.length*100)+'%';
    content.innerHTML = `
      <div class="test-prompt">
        <div class="prompt-num">Situation ${currentIndex+1} of ${SRT_SITUATIONS.length}</div>
        <div class="prompt-text">${SRT_SITUATIONS[currentIndex]}</div>
      </div>
      <textarea class="test-textarea" id="testInput" placeholder="What would you do? Write your natural reaction..." style="min-height:100px"></textarea>
      <div class="test-nav-btns">
        <button class="btn btn-primary" onclick="nextItem()">Next →</button>
      </div>`;
    startCountdown(secondsLeft, true);
  } else if (testType === 'ppdt') {
    secondsLeft = 30;
    content.innerHTML = `
      <div class="test-prompt">
        <div class="prompt-num">📷 Study the image for 30 seconds</div>
        <div class="prompt-text" style="font-style:italic;color:#aaa">${PPDT_IMAGE}</div>
      </div>
      <div id="ppdtWriteArea" class="hidden">
        <div style="color:#888;font-size:0.85rem;margin-bottom:1rem">Write your perception (4 minutes):</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
          <div><label style="color:#888;font-size:0.8rem">Number of characters:</label>
            <input id="ppdtChars" style="width:100%;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);border-radius:6px;padding:8px;color:white;outline:none" type="number" min="1" max="5"/></div>
          <div><label style="color:#888;font-size:0.8rem">Overall mood:</label>
            <select id="ppdtMood" style="width:100%;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);border-radius:6px;padding:8px;color:white;outline:none">
              <option>Happy/Positive</option><option>Tense/Anxious</option><option>Determined</option><option>Sad/Distressed</option>
            </select></div>
        </div>
        <textarea class="test-textarea" id="testInput" placeholder="Write your story about this picture..."></textarea>
        <button class="btn btn-primary" style="margin-top:1rem" onclick="nextItem()">Submit →</button>
      </div>`;
    startCountdown(30, false, () => {
      secondsLeft = 240;
      document.getElementById('ppdtWriteArea').classList.remove('hidden');
      startCountdown(240);
    });
  }
}

function startCountdown(seconds, autoNext = false, onEnd = null) {
  secondsLeft = seconds;
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay();
    if (secondsLeft <= 10) document.getElementById('testTimer').classList.add('urgent');
    else document.getElementById('testTimer').classList.remove('urgent');
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      if (onEnd) { onEnd(); return; }
      if (autoNext) nextItem();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(secondsLeft/60).toString().padStart(2,'0');
  const s = (secondsLeft%60).toString().padStart(2,'0');
  document.getElementById('testTimer').textContent = `${m}:${s}`;
}

function nextItem() {
  clearInterval(timerInterval);
  const input = document.getElementById('testInput')?.value || '';
  let extra = {};
  if (testType === 'ppdt') {
    extra = { chars: document.getElementById('ppdtChars')?.value, mood: document.getElementById('ppdtMood')?.value };
  }
  responses.push({ index: currentIndex, prompt: getPrompt(), response: input, ...extra });
  currentIndex++;
  renderTestItem();
}

function getPrompt() {
  if (testType === 'tat') return TAT_IMAGES[currentIndex];
  if (testType === 'wat') return WAT_WORDS[currentIndex];
  if (testType === 'srt') return SRT_SITUATIONS[currentIndex];
  return PPDT_IMAGE;
}

function finishTest() {
  clearInterval(timerInterval);
  document.getElementById('testArea').classList.add('hidden');
  document.getElementById('testResults').classList.remove('hidden');
  renderResults();
}

function exitTest() {
  clearInterval(timerInterval);
  document.getElementById('testArea').classList.add('hidden');
  document.getElementById('testResults').classList.add('hidden');
  document.querySelector('.ssb-test-nav').classList.remove('hidden');
}

function analyseOLQ(text) {
  if (!text || text.length < 10) return { score: 0, tips: ['Response too short — aim for 3-4 sentences minimum.'] };
  const tips = [];
  const t = text.toLowerCase();
  let score = 0;
  if (t.includes('help') || t.includes('assist') || t.includes('support')) { score++; tips.push('✅ Shows cooperation/support'); }
  if (t.includes('lead') || t.includes('command') || t.includes('direct')) { score++; tips.push('✅ Shows leadership ability'); }
  if (t.includes('decide') || t.includes('action') || t.includes('immediately')) { score++; tips.push('✅ Shows decisiveness'); }
  if (t.includes('brave') || t.includes('courage') || t.includes('fearless') || t.includes('bold')) { score++; tips.push('✅ Shows courage'); }
  if (t.includes('success') || t.includes('achieve') || t.includes('accomplish') || t.includes('won')) { score++; tips.push('✅ Positive outcome shown'); }
  if (t.includes('team') || t.includes('group') || t.includes('together') || t.includes('unit')) { score++; tips.push('✅ Shows teamwork'); }
  if (tips.length === 0) tips.push('💡 Add: hero takes action, faces challenge, achieves positive outcome, helps others.');
  return { score, tips };
}

function renderResults() {
  const el = document.getElementById('testResults');
  const attempted = responses.filter(r => r.response?.trim()).length;
  const total = responses.length;
  const avgOLQ = responses.reduce((s,r) => s + analyseOLQ(r.response).score, 0) / Math.max(total,1);
  const pct = Math.round(avgOLQ/6*100);

  const level = pct >= 70 ? '🎖️ Excellent — Strong OLQ display'
    : pct >= 50 ? '👍 Good — Keep practising'
    : '📚 Needs Improvement — Focus on positive, action-oriented responses';

  el.innerHTML = `
    <div class="ssb-score-box">
      <div class="ssb-score-num">${pct}%</div>
      <div style="color:var(--gold-light);font-size:1.1rem;margin:0.5rem 0">${level}</div>
      <div style="color:#888">${attempted}/${total} attempted</div>
    </div>
    <div style="background:rgba(255,255,255,0.04);border-radius:10px;border:1px solid rgba(255,255,255,0.08);padding:1.5rem;margin-bottom:2rem">
      <h3 style="color:white;font-family:Rajdhani,sans-serif;font-size:1.2rem;margin-bottom:1rem">🤖 AI Feedback</h3>
      <div style="color:#ccc;font-size:0.9rem;line-height:1.8">
        <div>• Always ensure your story/response has a <strong style="color:var(--gold-light)">hero who takes decisive action</strong></div>
        <div>• The hero should <strong style="color:var(--gold-light)">face a problem and solve it</strong> with a positive outcome</div>
        <div>• Avoid negative themes like death, failure without recovery, or passive heroes</div>
        <div>• Show <strong style="color:var(--gold-light)">OLQs: initiative, courage, teamwork, resilience</strong> in every response</div>
        <div>• Keep language simple and action-oriented</div>
      </div>
    </div>
    <h3 style="color:white;font-family:Rajdhani,sans-serif;font-size:1.3rem;margin-bottom:1rem">Your Responses</h3>
    ${responses.map((r,i) => {
      const analysis = analyseOLQ(r.response);
      return `<div class="result-card">
        <div class="result-prompt">📌 ${r.prompt?.slice(0,80)}${r.prompt?.length>80?'...':''}</div>
        <div class="result-response">${r.response || '<em style="color:#555">No response</em>'}</div>
        <div class="olq-feedback">${analysis.tips.join(' · ')}</div>
      </div>`;
    }).join('')}
    <div style="display:flex;gap:1rem;margin-top:2rem">
      <button class="btn btn-primary" onclick="exitTest()">Try Again</button>
      <a href="mentor.html" class="btn btn-outline">Get AI Mentor Tips</a>
    </div>`;
}
