const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

let allCA = [];
let selectedCat = '';
let attemptedMap = {}; // id -> selected answer

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([loadToday(), loadWeek(), loadAll()]);
});

// ===== TODAY =====
async function loadToday() {
  try {
    const res = await fetch(`${API}/currentaffairs/today`);
    const q = await res.json();
    renderTodayCard(q);
  } catch(e) {
    document.getElementById('todayCard').innerHTML = '<p style="color:#888;padding:1rem">Could not load today\'s question. Is the backend running?</p>';
  }
}

function renderTodayCard(q) {
  const id = `today-${q.id}`;
  document.getElementById('todayCard').innerHTML = `
    <div class="today-card">
      <div class="ca-date">📅 ${q.date}</div>
      <span class="ca-category">${q.category}</span>
      <div class="ca-headline">${q.headline}</div>
      <div class="ca-qa-section">
        <div class="ca-question-text"><strong>Q:</strong> ${q.question}</div>
        <div class="ca-options" id="${id}-opts">
          ${q.options.map(opt => `
            <button class="ca-opt-btn" onclick="attemptCA('${id}','${esc(opt)}','${esc(q.answer)}',this)">
              ${opt}
            </button>`).join('')}
        </div>
        <div class="ca-explanation hidden" id="${id}-exp">💡 ${q.explanation}</div>
      </div>
    </div>`;
}

// ===== WEEK =====
async function loadWeek() {
  try {
    const res = await fetch(`${API}/currentaffairs/week`);
    const data = await res.json();
    const el = document.getElementById('weekContainer');
    el.innerHTML = data.questions.map(q => `
      <div class="ca-week-card" onclick="openCAModal(${JSON.stringify(q).replace(/"/g,'&quot;')})">
        <div class="ca-date">${q.date}</div>
        <span class="cat-badge cat-${q.category.toLowerCase()}">${q.category}</span>
        <div class="ca-headline">${q.headline}</div>
        <button class="ca-btn">Attempt Question →</button>
      </div>`).join('');
  } catch(e) {
    document.getElementById('weekContainer').innerHTML = '<p style="color:#888">Could not load this week\'s questions.</p>';
  }
}

// ===== ALL CA =====
async function loadAll() {
  try {
    const res = await fetch(`${API}/currentaffairs/all`);
    const data = await res.json();
    allCA = data.questions;
    buildCategoryFilters();
    renderAllCA();
  } catch(e) {
    document.getElementById('allCAContainer').innerHTML = '<p style="color:#888">Could not load current affairs.</p>';
  }
}

function buildCategoryFilters() {
  const cats = [...new Set(allCA.map(q => q.category))];
  document.getElementById('catFilters').innerHTML =
    `<span class="cat-chip ${selectedCat===''?'active':''}" onclick="setCat('')">All</span>` +
    cats.map(c => `<span class="cat-chip ${selectedCat===c?'active':''}" onclick="setCat('${c}')">${c}</span>`).join('');
}

function setCat(cat) {
  selectedCat = cat;
  buildCategoryFilters();
  renderAllCA();
}

function filterCA() { renderAllCA(); }

function renderAllCA() {
  const search = (document.getElementById('caSearch').value || '').toLowerCase();
  let items = allCA;
  if (selectedCat) items = items.filter(q => q.category === selectedCat);
  if (search) items = items.filter(q =>
    q.headline.toLowerCase().includes(search) ||
    q.question.toLowerCase().includes(search));

  if (!items.length) {
    document.getElementById('allCAContainer').innerHTML = '<p style="color:#666;padding:1rem">No items found.</p>';
    return;
  }

  document.getElementById('allCAContainer').innerHTML = items.map(q => {
    const id = `ca-${q.id}`;
    return `
      <div class="ca-item">
        <div class="ca-item-meta">
          <span class="ca-date">${q.date}</span>
          <span class="cat-badge cat-${q.category.toLowerCase()}">${q.category}</span>
        </div>
        <div class="ca-item-headline">${q.headline}</div>
        <button class="ca-toggle-qa" onclick="toggleQA('${id}',this)">▶ Attempt Question</button>
        <div class="ca-qa-body hidden" id="${id}-qa">
          <div class="ca-question-text"><strong>Q:</strong> ${q.question}</div>
          <div class="ca-options" id="${id}-opts">
            ${q.options.map(opt => `
              <button class="ca-opt-btn" onclick="attemptCA('${id}','${esc(opt)}','${esc(q.answer)}',this)">
                ${opt}
              </button>`).join('')}
          </div>
          <div class="ca-explanation hidden" id="${id}-exp">💡 ${q.explanation}</div>
        </div>
      </div>`;
  }).join('');
}

function toggleQA(id, btn) {
  const qa = document.getElementById(`${id}-qa`);
  const hidden = qa.classList.toggle('hidden');
  btn.textContent = hidden ? '▶ Attempt Question' : '▼ Hide Question';
}

// ===== ATTEMPT =====
function attemptCA(id, selected, correct, btn) {
  const optsEl = document.getElementById(`${id}-opts`);
  if (!optsEl || optsEl.dataset.answered) return;
  optsEl.dataset.answered = '1';
  optsEl.querySelectorAll('.ca-opt-btn').forEach(b => {
    b.disabled = true;
    if (b.textContent.trim() === correct) b.classList.add('correct');
  });
  if (selected !== correct) btn.classList.add('wrong');
  const expEl = document.getElementById(`${id}-exp`);
  if (expEl) expEl.classList.remove('hidden');
}

// ===== MODAL =====
function openCAModal(q) {
  const id = `modal-${q.id}`;
  document.getElementById('caModalContent').innerHTML = `
    <button class="ca-modal-close" onclick="closeCAModal()">✕</button>
    <div class="ca-date">${q.date}</div>
    <span class="ca-category">${q.category}</span>
    <div class="ca-headline" style="font-size:1.2rem;margin:0.75rem 0">${q.headline}</div>
    <div class="ca-question-text"><strong>Q:</strong> ${q.question}</div>
    <div class="ca-options" id="${id}-opts">
      ${q.options.map(opt => `
        <button class="ca-opt-btn" onclick="attemptCA('${id}','${esc(opt)}','${esc(q.answer)}',this)">
          ${opt}
        </button>`).join('')}
    </div>
    <div class="ca-explanation hidden" id="${id}-exp">💡 ${q.explanation}</div>`;
  document.getElementById('caModal').classList.remove('hidden');
}
function closeCAModal() { document.getElementById('caModal').classList.add('hidden'); }

function esc(s) { return (s||'').replace(/'/g,"\\'"); }
