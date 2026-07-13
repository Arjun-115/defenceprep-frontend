const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';
const ADMIN_API = API + '/admin';

let token = localStorage.getItem('admin_token') || '';
let currentPage = 'dashboard';
let qPage = 1;

// ── INIT ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (token) { showApp(); loadPage('dashboard'); }
});

// ── AUTH ──────────────────────────────────────────────────
async function doLogin() {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  const errEl = document.getElementById('loginError');
  errEl.classList.add('hidden');
  try {
    const res = await fetch(`${ADMIN_API}/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password: pass })
    });
    if (!res.ok) { const d = await res.json(); throw new Error(d.detail || 'Invalid credentials'); }
    const data = await res.json();
    token = data.token;
    localStorage.setItem('admin_token', token);
    document.getElementById('adminUser').textContent = '👤 ' + data.username;
    showApp();
    loadPage('dashboard');
  } catch (e) {
    errEl.textContent = e.message;
    errEl.classList.remove('hidden');
  }
}

function showApp() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('adminApp').classList.remove('hidden');
  const payload = parseJWT(token);
  if (payload) document.getElementById('adminUser').textContent = '👤 ' + (payload.sub || 'admin');
}

function logout() {
  token = ''; localStorage.removeItem('admin_token');
  document.getElementById('adminApp').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
}

function parseJWT(t) {
  try { return JSON.parse(atob(t.split('.')[1])); } catch { return null; }
}

function authHeaders() {
  return { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };
}

async function adminFetch(path, opts = {}) {
  opts.headers = { ...authHeaders(), ...(opts.headers || {}) };
  const res = await fetch(ADMIN_API + path, opts);
  if (res.status === 401 || res.status === 403) { logout(); throw new Error('Session expired'); }
  return res;
}

// ── NAV ───────────────────────────────────────────────────
function showPage(name, el) {
  document.querySelectorAll('.snav').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');
  currentPage = name;
  const titles = { dashboard:'📊 Dashboard', questions:'❓ Question Bank', upload:'📤 Upload PDF',
    materials:'📚 Study Materials', currentaffairs:'📰 Current Affairs',
    settings:'⚙️ Site Settings', imports:'📥 Import JSON' };
  document.getElementById('pageTitle').textContent = titles[name] || name;
  loadPage(name);
}

async function loadPage(name) {
  const el = document.getElementById('pageContent');
  el.innerHTML = '<div style="color:#555;padding:2rem">Loading...</div>';
  const pages = { dashboard: renderDashboard, questions: renderQuestions,
    upload: renderUpload, materials: renderMaterials,
    currentaffairs: renderCurrentAffairs, settings: renderSettings,
    imports: renderImports };
  if (pages[name]) await pages[name](el);
}

// ── DASHBOARD ─────────────────────────────────────────────
async function renderDashboard(el) {
  try {
    const res = await adminFetch('/dashboard');
    const d = await res.json();
    const s = d.stats;
    el.innerHTML = `
      <div class="stat-grid">
        <div class="stat-card stat-gold"><div class="stat-num">${s.total_questions}</div><div class="stat-label">Total Questions</div></div>
        <div class="stat-card stat-green"><div class="stat-num">${s.custom_questions}</div><div class="stat-label">Admin Added</div></div>
        <div class="stat-card stat-blue"><div class="stat-num">${s.study_materials}</div><div class="stat-label">Study Materials</div></div>
        <div class="stat-card stat-yellow"><div class="stat-num">${s.pdf_uploads}</div><div class="stat-label">PDFs Uploaded</div></div>
        <div class="stat-card stat-green"><div class="stat-num">${s.current_affairs}</div><div class="stat-label">Current Affairs</div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem">
        <div class="admin-card">
          <h3>📊 Questions by Subject</h3>
          ${Object.entries(d.subject_breakdown || {}).map(([s,c]) =>
            `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--admin-border)">
              <span style="color:#ccc">${s}</span><span class="badge badge-gold">${c}</span></div>`
          ).join('')}
        </div>
        <div class="admin-card">
          <h3>📤 Recent PDF Uploads</h3>
          ${d.recent_uploads.length ? d.recent_uploads.map(u => `
            <div style="padding:8px 0;border-bottom:1px solid var(--admin-border)">
              <div style="color:#ccc;font-size:0.88rem">${u.filename}</div>
              <div style="color:#666;font-size:0.78rem">${u.subject} · ${u.questions_extracted} questions · ${u.uploaded_at?.slice(0,10)}</div>
            </div>`).join('') :
            '<p style="color:#555">No uploads yet</p>'}
          <div style="margin-top:1rem">
            <button class="btn-sm btn-gold" onclick="showPage('upload',null)">Upload New PDF →</button>
          </div>
        </div>
      </div>
      <div class="admin-card" style="margin-top:0">
        <h3>⚡ Quick Actions</h3>
        <div style="display:flex;gap:0.8rem;flex-wrap:wrap">
          <button class="btn-sm btn-green" onclick="showPage('questions',null);openAddQuestion()">+ Add Question</button>
          <button class="btn-sm btn-blue" onclick="showPage('upload',null)">📤 Upload PDF</button>
          <button class="btn-sm btn-gold" onclick="showPage('materials',null)">📚 Add Material</button>
          <button class="btn-sm btn-blue" onclick="showPage('currentaffairs',null)">📰 Add Current Affair</button>
          <button class="btn-sm btn-red" onclick="showPage('settings',null)">⚙️ Settings</button>
        </div>
      </div>`;
  } catch (e) {
    el.innerHTML = `<div class="admin-alert alert-error">Error loading dashboard: ${e.message}</div>`;
  }
}

// ── QUESTIONS ─────────────────────────────────────────────
let allQuestionsCache = [];
let qFilter = { subject: '', source: '' };

async function renderQuestions(el) {
  const subjects = ['', 'English', 'Elementary Mathematics', 'General Knowledge'];
  el.innerHTML = `
    <div class="search-bar">
      <input class="search-input" id="qSearch" placeholder="Search questions..." oninput="filterQuestions()"/>
      <select id="qSubjectFilter" onchange="filterQuestions()" style="padding:9px 12px;background:var(--admin-bg);border:1px solid var(--admin-border);border-radius:6px;color:var(--admin-text)">
        ${subjects.map(s => `<option value="${s}">${s || 'All Subjects'}</option>`).join('')}
      </select>
      <select id="qSourceFilter" onchange="filterQuestions()" style="padding:9px 12px;background:var(--admin-bg);border:1px solid var(--admin-border);border-radius:6px;color:var(--admin-text)">
        <option value="">All Sources</option>
        <option value="admin">Admin Added</option>
        <option value="pdf_upload">PDF Upload</option>
      </select>
      <button class="btn-sm btn-green" onclick="openAddQuestion()">+ Add Question</button>
    </div>
    <div id="qAlert"></div>
    <div id="qTableWrap"></div>
    <div class="pagination" id="qPagination"></div>`;
  await loadQuestions();
}

async function loadQuestions() {
  try {
    const subj = document.getElementById('qSubjectFilter')?.value || '';
    const src = document.getElementById('qSourceFilter')?.value || '';
    let url = `/questions?page=${qPage}&limit=30`;
    if (subj) url += `&subject=${encodeURIComponent(subj)}`;
    if (src) url += `&source=${src}`;
    const res = await adminFetch(url);
    const data = await res.json();
    allQuestionsCache = data.questions;
    renderQTable(data.questions, data.total, data.page, data.limit);
  } catch(e) {
    document.getElementById('qTableWrap').innerHTML = `<div class="admin-alert alert-error">${e.message}</div>`;
  }
}

function renderQTable(questions, total, page, limit) {
  const wrap = document.getElementById('qTableWrap');
  if (!questions.length) { wrap.innerHTML = '<p style="color:#555;padding:1rem">No questions found.</p>'; return; }
  wrap.innerHTML = `
    <div style="color:#666;font-size:0.82rem;margin-bottom:0.8rem">Showing ${questions.length} of ${total} questions</div>
    <table class="admin-table">
      <thead><tr><th>#</th><th>Question</th><th>Subject</th><th>Topic</th><th>Year</th><th>Source</th><th>Actions</th></tr></thead>
      <tbody>${questions.map(q => `
        <tr>
          <td style="color:#555">${q.id}</td>
          <td style="max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${q.question}">${q.question}</td>
          <td><span class="badge badge-blue">${q.subject?.split(' ').pop()}</span></td>
          <td style="color:#888;font-size:0.8rem">${q.topic || '—'}</td>
          <td style="color:#888">${q.year || '—'}</td>
          <td><span class="badge ${q.source === 'admin' || q.source === 'pdf_upload' ? 'badge-green' : 'badge-gold'}">${q.source || 'builtin'}</span></td>
          <td>
            <button class="btn-sm btn-blue" onclick='openEditQuestion(${JSON.stringify(q).replace(/'/g,"&apos;")})' style="margin-right:4px">Edit</button>
            ${(q.source === 'admin' || q.source === 'pdf_upload') ?
              `<button class="btn-sm btn-red" onclick="deleteQuestion(${q.id})">Del</button>` : ''}
          </td>
        </tr>`).join('')}
      </tbody>
    </table>`;

  // Pagination
  const totalPages = Math.ceil(total / limit);
  const pag = document.getElementById('qPagination');
  pag.innerHTML = '';
  for (let p = 1; p <= Math.min(totalPages, 10); p++) {
    const btn = document.createElement('button');
    btn.className = `page-btn ${p === page ? 'active' : ''}`;
    btn.textContent = p;
    btn.onclick = () => { qPage = p; loadQuestions(); };
    pag.appendChild(btn);
  }
}

function filterQuestions() { qPage = 1; loadQuestions(); }

function openAddQuestion() {
  showModal('add', {
    exam: 'cds', year: 2024, paper: 'I',
    subject: 'General Knowledge', topic: '',
    question: '', options: ['','','',''], answer: '', explanation: ''
  });
}

function openEditQuestion(q) { showModal('edit', q); }

function showModal(mode, q) {
  const existing = document.getElementById('qModal');
  if (existing) existing.remove();
  const opts = q.options || ['','','',''];
  const modal = document.createElement('div');
  modal.id = 'qModal';
  modal.className = 'admin-modal';
  modal.innerHTML = `
    <div class="modal-overlay" onclick="closeModal()"></div>
    <div class="modal-box">
      <button class="modal-close" onclick="closeModal()">✕</button>
      <h3>${mode === 'add' ? '➕ Add New Question' : '✏️ Edit Question'}</h3>
      <div id="modalAlert"></div>
      <div class="form-grid">
        <div class="form-group">
          <label>Subject</label>
          <select id="mSubject">
            <option ${q.subject==='English'?'selected':''}>English</option>
            <option ${q.subject==='Elementary Mathematics'?'selected':''}>Elementary Mathematics</option>
            <option ${q.subject==='General Knowledge'?'selected':''}>General Knowledge</option>
          </select>
        </div>
        <div class="form-group"><label>Topic</label><input id="mTopic" value="${q.topic||''}"/></div>
        <div class="form-group"><label>Year</label><input id="mYear" type="number" value="${q.year||2024}"/></div>
        <div class="form-group">
          <label>Paper</label>
          <select id="mPaper"><option ${q.paper==='I'?'selected':''}>I</option><option ${q.paper==='II'?'selected':''}>II</option></select>
        </div>
      </div>
      <div class="form-group"><label>Question</label><textarea id="mQuestion">${q.question||''}</textarea></div>
      <div class="form-grid">
        <div class="form-group"><label>Option A</label><input id="mOpt0" value="${opts[0]||''}"/></div>
        <div class="form-group"><label>Option B</label><input id="mOpt1" value="${opts[1]||''}"/></div>
        <div class="form-group"><label>Option C</label><input id="mOpt2" value="${opts[2]||''}"/></div>
        <div class="form-group"><label>Option D</label><input id="mOpt3" value="${opts[3]||''}"/></div>
      </div>
      <div class="form-group"><label>Correct Answer</label><input id="mAnswer" value="${q.answer||''}" placeholder="Type exact answer text"/></div>
      <div class="form-group"><label>Explanation</label><textarea id="mExplanation">${q.explanation||''}</textarea></div>
      <button class="admin-btn-primary" onclick="saveQuestion(${mode==='edit' ? q.id : 'null'})" style="margin-top:0.5rem">
        ${mode === 'add' ? '➕ Add Question' : '💾 Save Changes'}
      </button>
    </div>`;
  document.body.appendChild(modal);
}

function closeModal() {
  const m = document.getElementById('qModal');
  if (m) m.remove();
}

async function saveQuestion(id) {
  const q = {
    subject: document.getElementById('mSubject').value,
    topic: document.getElementById('mTopic').value,
    year: parseInt(document.getElementById('mYear').value),
    paper: document.getElementById('mPaper').value,
    question: document.getElementById('mQuestion').value,
    options: [0,1,2,3].map(i => document.getElementById(`mOpt${i}`).value),
    answer: document.getElementById('mAnswer').value,
    explanation: document.getElementById('mExplanation').value,
    exam: 'cds', source: 'admin',
  };
  if (id) q.id = id;
  if (!q.question || !q.answer) {
    document.getElementById('modalAlert').innerHTML = '<div class="admin-alert alert-error">Question and Answer are required.</div>';
    return;
  }
  try {
    const url = id ? `/questions/${id}` : '/questions';
    const method = id ? 'PUT' : 'POST';
    const res = await adminFetch(url, { method, body: JSON.stringify(q) });
    const data = await res.json();
    closeModal();
    showAlert('qAlert', 'success', `Question ${id ? 'updated' : 'added'} successfully!`);
    await loadQuestions();
  } catch(e) {
    document.getElementById('modalAlert').innerHTML = `<div class="admin-alert alert-error">${e.message}</div>`;
  }
}

async function deleteQuestion(id) {
  if (!confirm('Delete this question? This cannot be undone.')) return;
  try {
    await adminFetch(`/questions/${id}`, { method: 'DELETE' });
    showAlert('qAlert', 'success', 'Question deleted.');
    await loadQuestions();
  } catch(e) { showAlert('qAlert', 'error', e.message); }
}

// ── PDF UPLOAD ─────────────────────────────────────────────
function renderUpload(el) {
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem">
      <div class="admin-card">
        <h3>📤 Upload PYQ PDF</h3>
        <p style="color:#666;font-size:0.85rem;margin-bottom:1.2rem">Upload PDF containing MCQ questions. The system will auto-extract questions and add them to the question bank.</p>
        <div id="pdfAlert"></div>
        <div class="form-group"><label>Subject</label>
          <select id="pdfSubject">
            <option>General Knowledge</option><option>English</option><option>Elementary Mathematics</option>
          </select>
        </div>
        <div class="form-grid">
          <div class="form-group"><label>Exam Year</label><input id="pdfYear" type="number" value="2024"/></div>
          <div class="form-group"><label>Paper</label>
            <select id="pdfPaper"><option>I</option><option>II</option></select>
          </div>
        </div>
        <div class="upload-zone" id="pyqDropZone" onclick="document.getElementById('pyqFile').click()"
          ondragover="event.preventDefault();this.classList.add('drag-over')"
          ondragleave="this.classList.remove('drag-over')"
          ondrop="handleDrop(event,'pyqFile')">
          <div class="upload-icon">📄</div>
          <p>Click or drag PDF here</p>
          <p style="font-size:0.78rem;color:#444;margin-top:0.3rem">Max 10MB · PDF only</p>
        </div>
        <input type="file" id="pyqFile" accept=".pdf" style="display:none" onchange="uploadPYQPDF()"/>
        <div id="pdfResult" style="margin-top:1rem"></div>
      </div>

      <div class="admin-card">
        <h3>📚 Upload Study Material PDF</h3>
        <p style="color:#666;font-size:0.85rem;margin-bottom:1.2rem">Upload PDF as study material. Text will be extracted and stored for students.</p>
        <div id="matAlert"></div>
        <div class="form-group"><label>Material Title</label><input id="matTitle" placeholder="e.g. CDS English Grammar Notes"/></div>
        <div class="form-group"><label>Subject</label>
          <select id="matSubject"><option>English</option><option>Mathematics</option><option>General Knowledge</option><option>SSB</option><option>General</option></select>
        </div>
        <div class="form-group"><label>Description</label><textarea id="matDesc" style="min-height:60px" placeholder="Brief description..."></textarea></div>
        <div class="upload-zone" id="matDropZone" onclick="document.getElementById('matFile').click()">
          <div class="upload-icon">📚</div><p>Click or drag PDF here</p>
        </div>
        <input type="file" id="matFile" accept=".pdf" style="display:none" onchange="uploadMaterialPDF()"/>
        <div id="matResult" style="margin-top:1rem"></div>
      </div>
    </div>

    <div class="admin-card">
      <h3>📋 Upload History</h3>
      <div id="uploadHistory"><div style="color:#555">Loading...</div></div>
    </div>`;
  loadUploadHistory();
}

async function uploadPYQPDF() {
  const file = document.getElementById('pyqFile').files[0];
  if (!file) return;
  const alertEl = document.getElementById('pdfAlert');
  const resultEl = document.getElementById('pdfResult');
  alertEl.innerHTML = '<div class="admin-alert alert-info">⏳ Extracting questions from PDF...</div>';
  resultEl.innerHTML = '';

  const fd = new FormData();
  fd.append('file', file);
  fd.append('subject', document.getElementById('pdfSubject').value);
  fd.append('year', document.getElementById('pdfYear').value);
  fd.append('paper', document.getElementById('pdfPaper').value);
  fd.append('exam', 'cds');

  try {
    const res = await fetch(`${ADMIN_API}/upload/pdf`, {
      method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: fd
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Upload failed');
    alertEl.innerHTML = `<div class="admin-alert alert-success">✅ ${data.message}</div>`;
    resultEl.innerHTML = `
      <div style="background:var(--admin-bg);border-radius:6px;padding:1rem;border:1px solid var(--admin-border)">
        <div style="color:#ccc;margin-bottom:0.5rem">📊 Extraction Results:</div>
        <div style="color:#888;font-size:0.85rem">Questions found: <strong style="color:var(--green)">${data.upload.questions_extracted}</strong></div>
        <div style="color:#888;font-size:0.85rem">File size: ${data.upload.file_size_kb} KB</div>
        ${data.questions_preview?.length ? `
          <div style="margin-top:0.8rem;color:#888;font-size:0.8rem">Preview (first ${data.questions_preview.length}):</div>
          ${data.questions_preview.map(q => `<div style="color:#666;font-size:0.78rem;padding:4px 0;border-bottom:1px solid var(--admin-border)">• ${q.question?.slice(0,80)}...</div>`).join('')}` : ''}
      </div>`;
    loadUploadHistory();
  } catch(e) {
    alertEl.innerHTML = `<div class="admin-alert alert-error">❌ ${e.message}</div>`;
  }
}

async function uploadMaterialPDF() {
  const file = document.getElementById('matFile').files[0];
  if (!file) return;
  const title = document.getElementById('matTitle').value;
  if (!title) { document.getElementById('matAlert').innerHTML = '<div class="admin-alert alert-error">Title is required.</div>'; return; }

  document.getElementById('matAlert').innerHTML = '<div class="admin-alert alert-info">⏳ Uploading...</div>';
  const fd = new FormData();
  fd.append('file', file);
  fd.append('title', title);
  fd.append('subject', document.getElementById('matSubject').value);
  fd.append('description', document.getElementById('matDesc').value);

  try {
    const res = await fetch(`${ADMIN_API}/materials/upload-pdf`, {
      method: 'POST', headers: { 'Authorization': `Bearer ${token}` }, body: fd
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Upload failed');
    document.getElementById('matAlert').innerHTML = `<div class="admin-alert alert-success">✅ ${data.message}</div>`;
    document.getElementById('matResult').innerHTML = `<div style="color:#888;font-size:0.85rem">Text extracted: ${data.material.content?.length || 0} chars</div>`;
  } catch(e) {
    document.getElementById('matAlert').innerHTML = `<div class="admin-alert alert-error">❌ ${e.message}</div>`;
  }
}

function handleDrop(e, inputId) {
  e.preventDefault();
  document.getElementById(inputId.replace('File','DropZone'))?.classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) {
    const input = document.getElementById(inputId);
    const dt = new DataTransfer(); dt.items.add(file); input.files = dt.files;
    if (inputId === 'pyqFile') uploadPYQPDF();
    else uploadMaterialPDF();
  }
}

async function loadUploadHistory() {
  try {
    const res = await adminFetch('/uploads');
    const data = await res.json();
    const uploads = data.uploads.reverse();
    document.getElementById('uploadHistory').innerHTML = uploads.length ?
      `<table class="admin-table">
        <thead><tr><th>Filename</th><th>Subject</th><th>Year</th><th>Questions</th><th>Size</th><th>Date</th></tr></thead>
        <tbody>${uploads.map(u => `
          <tr>
            <td style="color:#ccc">${u.filename}</td>
            <td><span class="badge badge-blue">${u.subject}</span></td>
            <td style="color:#888">${u.year}</td>
            <td><span class="badge badge-green">${u.questions_extracted}</span></td>
            <td style="color:#555">${u.file_size_kb} KB</td>
            <td style="color:#555">${u.uploaded_at?.slice(0,10)}</td>
          </tr>`).join('')}
        </tbody></table>` :
      '<p style="color:#555">No uploads yet.</p>';
  } catch(e) { document.getElementById('uploadHistory').innerHTML = `<p style="color:#f85149">${e.message}</p>`; }
}

// ── STUDY MATERIALS ───────────────────────────────────────
async function renderMaterials(el) {
  el.innerHTML = `
    <div id="matPageAlert"></div>
    <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:1.5rem">
      <div class="admin-card">
        <h3>➕ Add Study Material</h3>
        <div class="form-group"><label>Title</label><input id="newMatTitle" placeholder="e.g. Trigonometry Formulas"/></div>
        <div class="form-group"><label>Subject</label>
          <select id="newMatSubject"><option>English</option><option>Elementary Mathematics</option><option>General Knowledge</option><option>SSB</option><option>General</option></select>
        </div>
        <div class="form-group"><label>Type</label>
          <select id="newMatType"><option value="note">📝 Notes</option><option value="formula">📐 Formula Sheet</option><option value="guide">📖 Guide</option><option value="pdf">📄 PDF (use Upload tab)</option></select>
        </div>
        <div class="form-group"><label>Description</label><input id="newMatDesc" placeholder="Brief description"/></div>
        <div class="form-group"><label>Content</label><textarea id="newMatContent" style="min-height:150px" placeholder="Paste your content here..."></textarea></div>
        <button class="admin-btn-primary" onclick="addMaterial()">➕ Add Material</button>
      </div>
      <div class="admin-card">
        <h3>📚 All Materials</h3>
        <div id="materialsTable"><div style="color:#555">Loading...</div></div>
      </div>
    </div>`;
  await loadMaterialsTable();
}

async function loadMaterialsTable() {
  try {
    const res = await adminFetch('/materials');
    const data = await res.json();
    const el = document.getElementById('materialsTable');
    if (!data.materials.length) { el.innerHTML = '<p style="color:#555">No materials yet.</p>'; return; }
    el.innerHTML = `<table class="admin-table">
      <thead><tr><th>Title</th><th>Subject</th><th>Type</th><th>Actions</th></tr></thead>
      <tbody>${data.materials.map(m => `
        <tr>
          <td style="color:#ccc">${m.title}</td>
          <td><span class="badge badge-blue">${m.subject}</span></td>
          <td><span class="badge badge-gold">${m.type || 'note'}</span></td>
          <td><button class="btn-sm btn-red" onclick="deleteMaterial(${m.id})">Delete</button></td>
        </tr>`).join('')}
      </tbody></table>`;
  } catch(e) { document.getElementById('materialsTable').innerHTML = `<p style="color:#f85149">${e.message}</p>`; }
}

async function addMaterial() {
  const m = {
    title: document.getElementById('newMatTitle').value,
    subject: document.getElementById('newMatSubject').value,
    type: document.getElementById('newMatType').value,
    description: document.getElementById('newMatDesc').value,
    content: document.getElementById('newMatContent').value,
  };
  if (!m.title) { showAlert('matPageAlert','error','Title is required.'); return; }
  try {
    await adminFetch('/materials', { method:'POST', body: JSON.stringify(m) });
    showAlert('matPageAlert','success','Material added!');
    document.getElementById('newMatTitle').value = '';
    document.getElementById('newMatContent').value = '';
    await loadMaterialsTable();
  } catch(e) { showAlert('matPageAlert','error',e.message); }
}

async function deleteMaterial(id) {
  if (!confirm('Delete this material?')) return;
  try {
    await adminFetch(`/materials/${id}`, { method:'DELETE' });
    showAlert('matPageAlert','success','Material deleted.');
    await loadMaterialsTable();
  } catch(e) { showAlert('matPageAlert','error',e.message); }
}

// ── CURRENT AFFAIRS ───────────────────────────────────────
async function renderCurrentAffairs(el) {
  el.innerHTML = `
    <div id="caAlert"></div>
    <div style="display:grid;grid-template-columns:1fr 1.5fr;gap:1.5rem">
      <div class="admin-card">
        <h3>➕ Add Current Affair</h3>
        <div class="form-group"><label>Date</label><input type="date" id="caDate"/></div>
        <div class="form-group"><label>Category</label>
          <select id="caCategory"><option>Defence</option><option>Space</option><option>Politics</option><option>International</option><option>Science</option></select>
        </div>
        <div class="form-group"><label>Headline</label><input id="caHeadline" placeholder="News headline"/></div>
        <div class="form-group"><label>Question</label><textarea id="caQuestion" style="min-height:80px"></textarea></div>
        <div class="form-group"><label>Option A</label><input id="caOpt0"/></div>
        <div class="form-group"><label>Option B</label><input id="caOpt1"/></div>
        <div class="form-group"><label>Option C</label><input id="caOpt2"/></div>
        <div class="form-group"><label>Option D</label><input id="caOpt3"/></div>
        <div class="form-group"><label>Correct Answer</label><input id="caAnswer" placeholder="Exact answer text"/></div>
        <div class="form-group"><label>Explanation</label><textarea id="caExplanation" style="min-height:60px"></textarea></div>
        <button class="admin-btn-primary" onclick="addCA()">➕ Add</button>
      </div>
      <div class="admin-card">
        <h3>📰 Added Current Affairs</h3>
        <div id="caTable"><div style="color:#555">Loading...</div></div>
      </div>
    </div>`;
  document.getElementById('caDate').value = new Date().toISOString().slice(0,10);
  await loadCATable();
}

async function loadCATable() {
  try {
    const res = await adminFetch('/currentaffairs');
    const data = await res.json();
    const el = document.getElementById('caTable');
    if (!data.items.length) { el.innerHTML = '<p style="color:#555">No custom current affairs yet.</p>'; return; }
    el.innerHTML = `<table class="admin-table">
      <thead><tr><th>Date</th><th>Category</th><th>Headline</th></tr></thead>
      <tbody>${data.items.map(c => `
        <tr>
          <td style="color:#888">${c.date || c.created_at?.slice(0,10)}</td>
          <td><span class="badge badge-gold">${c.category}</span></td>
          <td style="color:#ccc;font-size:0.85rem">${c.headline?.slice(0,60)}</td>
        </tr>`).join('')}
      </tbody></table>`;
  } catch(e) { document.getElementById('caTable').innerHTML = `<p style="color:#f85149">${e.message}</p>`; }
}

async function addCA() {
  const ca = {
    date: document.getElementById('caDate').value,
    category: document.getElementById('caCategory').value,
    headline: document.getElementById('caHeadline').value,
    question: document.getElementById('caQuestion').value,
    options: [0,1,2,3].map(i => document.getElementById(`caOpt${i}`).value),
    answer: document.getElementById('caAnswer').value,
    explanation: document.getElementById('caExplanation').value,
  };
  if (!ca.question || !ca.answer) { showAlert('caAlert','error','Question and Answer required.'); return; }
  try {
    await adminFetch('/currentaffairs', { method:'POST', body: JSON.stringify(ca) });
    showAlert('caAlert','success','Current affair added!');
    document.getElementById('caQuestion').value = '';
    document.getElementById('caHeadline').value = '';
    document.getElementById('caAnswer').value = '';
    await loadCATable();
  } catch(e) { showAlert('caAlert','error',e.message); }
}

// ── SETTINGS ─────────────────────────────────────────────
async function renderSettings(el) {
  try {
    const res = await adminFetch('/settings');
    const s = await res.json();
    el.innerHTML = `
      <div class="admin-card" style="max-width:700px">
        <h3>⚙️ Site Settings</h3>
        <div id="settingsAlert"></div>
        <div class="form-grid">
          <div class="form-group"><label>Site Name</label><input id="sSiteName" value="${s.site_name||''}"/></div>
          <div class="form-group"><label>Tagline</label><input id="sTagline" value="${s.tagline||''}"/></div>
        </div>
        <div class="form-group"><label>Announcement Banner (shown on homepage)</label><input id="sAnnouncement" value="${s.announcement||''}" placeholder="Leave blank to hide"/></div>
        <div class="form-group"><label>Contact Email</label><input id="sEmail" value="${s.contact_email||''}"/></div>
        <div class="form-group" style="display:flex;align-items:center;gap:1rem">
          <label style="margin:0">Maintenance Mode</label>
          <input type="checkbox" id="sMaintenance" ${s.maintenance_mode ? 'checked' : ''} style="width:auto"/>
          <span style="color:#666;font-size:0.82rem">Disables site for non-admins</span>
        </div>
        <button class="admin-btn-primary" onclick="saveSettings()" style="margin-top:0.5rem">💾 Save Settings</button>
      </div>
      <div class="admin-card" style="max-width:700px;margin-top:0">
        <h3>🔑 Change Admin Password</h3>
        <p style="color:#555;font-size:0.85rem;margin-bottom:1rem">Set <code style="background:#0f1117;padding:2px 6px;border-radius:4px;color:var(--gold)">ADMIN_PASSWORD</code> environment variable on Render to change password.</p>
        <div style="background:var(--admin-bg);border-radius:6px;padding:1rem;border:1px solid var(--admin-border)">
          <div style="color:#888;font-size:0.85rem">Current password is set via environment variable <code>ADMIN_PASSWORD</code> (default: admin@123)</div>
          <div style="color:#888;font-size:0.85rem;margin-top:0.5rem">On Render dashboard → Your service → Environment → Add variable</div>
        </div>
      </div>`;
  } catch(e) { el.innerHTML = `<div class="admin-alert alert-error">${e.message}</div>`; }
}

async function saveSettings() {
  const s = {
    site_name: document.getElementById('sSiteName').value,
    tagline: document.getElementById('sTagline').value,
    announcement: document.getElementById('sAnnouncement').value,
    contact_email: document.getElementById('sEmail').value,
    maintenance_mode: document.getElementById('sMaintenance').checked,
  };
  try {
    await adminFetch('/settings', { method:'PUT', body: JSON.stringify(s) });
    showAlert('settingsAlert','success','Settings saved!');
  } catch(e) { showAlert('settingsAlert','error',e.message); }
}

// ── JSON IMPORT ───────────────────────────────────────────
function renderImports(el) {
  el.innerHTML = `
    <div class="admin-card" style="max-width:700px">
      <h3>📥 Import Questions from JSON</h3>
      <p style="color:#666;font-size:0.85rem;margin-bottom:1.2rem">Upload a JSON file containing an array of question objects. Each must have: question, options (array of 4), answer, subject.</p>
      <div id="importAlert"></div>
      <div class="admin-card" style="background:var(--admin-bg);margin-bottom:1rem">
        <p style="color:#888;font-size:0.82rem;margin-bottom:0.5rem">Expected format:</p>
        <pre style="color:var(--gold-light);font-size:0.78rem;line-height:1.6">[
  {
    "subject": "General Knowledge",
    "topic": "History",
    "year": 2024,
    "paper": "I",
    "exam": "cds",
    "question": "Who built the Red Fort?",
    "options": ["Akbar", "Shah Jahan", "Aurangzeb", "Humayun"],
    "answer": "Shah Jahan",
    "explanation": "Shah Jahan built Red Fort between 1638-1648."
  }
]</pre>
      </div>
      <div class="upload-zone" onclick="document.getElementById('jsonFile').click()">
        <div class="upload-icon">📋</div>
        <p>Click to select JSON file</p>
      </div>
      <input type="file" id="jsonFile" accept=".json" style="display:none" onchange="importJSON()"/>
      <div id="importResult" style="margin-top:1rem"></div>
    </div>`;
}

async function importJSON() {
  const file = document.getElementById('jsonFile').files[0];
  if (!file) return;
  document.getElementById('importAlert').innerHTML = '<div class="admin-alert alert-info">⏳ Importing...</div>';
  const fd = new FormData();
  fd.append('file', file);
  try {
    const res = await fetch(`${ADMIN_API}/import/json`, {
      method:'POST', headers:{ 'Authorization': `Bearer ${token}` }, body: fd
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Import failed');
    document.getElementById('importAlert').innerHTML = '';
    document.getElementById('importResult').innerHTML = `
      <div class="admin-alert alert-success">
        ✅ Imported ${data.imported} questions. Skipped: ${data.skipped}
      </div>`;
  } catch(e) {
    document.getElementById('importAlert').innerHTML = `<div class="admin-alert alert-error">❌ ${e.message}</div>`;
  }
}

// ── HELPERS ───────────────────────────────────────────────
function showAlert(containerId, type, msg) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const cls = type === 'success' ? 'alert-success' : type === 'error' ? 'alert-error' : 'alert-info';
  el.innerHTML = `<div class="admin-alert ${cls}">${msg}</div>`;
  setTimeout(() => { if (el) el.innerHTML = ''; }, 4000);
}
