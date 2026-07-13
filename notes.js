const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

const NOTES_KEY = 'defenceprep_notes';
const BOOKMARKS_KEY = 'defenceprep_bookmarks';

let currentSubject = 'English';
let autoSaveTimer = null;

function toggleMenu() { document.querySelector('.nav-links').classList.toggle('open'); }

function loadNotes() {
  try { return JSON.parse(localStorage.getItem(NOTES_KEY) || '{}'); } catch { return {}; }
}
function saveNotes(notes) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

function loadBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]'); } catch { return []; }
}

function showNotesTab(tab, btn) {
  document.querySelectorAll('.ntab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.ntab-content').forEach(c => c.classList.add('hidden'));
  document.getElementById(`tab-${tab}`).classList.remove('hidden');
  if (tab === 'bookmarks') renderBookmarks();
  if (tab === 'notes') renderSavedNotesList();
}

function switchNoteSubject(subject, btn) {
  saveCurrentNote();
  currentSubject = subject;
  document.querySelectorAll('.snote-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('notesSubjectLabel').textContent = `${subject} Notes`;
  loadCurrentNote();
}

function loadCurrentNote() {
  const notes = loadNotes();
  const note = notes[currentSubject] || {text:'', savedAt:null};
  document.getElementById('notesTextarea').value = note.text || '';
  document.getElementById('notesMeta').textContent = note.savedAt
    ? `Last saved: ${new Date(note.savedAt).toLocaleString('en-IN')}`
    : 'Unsaved';
}

function saveNote() {
  saveCurrentNote(true);
}

function saveCurrentNote(showFeedback = false) {
  const text = document.getElementById('notesTextarea').value;
  const notes = loadNotes();
  notes[currentSubject] = {text, savedAt: new Date().toISOString()};
  saveNotes(notes);
  const meta = document.getElementById('notesMeta');
  meta.textContent = `Saved at ${new Date().toLocaleString('en-IN')}`;
  if (showFeedback) {
    meta.textContent += ' ✅';
    setTimeout(() => meta.textContent = `Last saved: ${new Date().toLocaleString('en-IN')}`, 2000);
  }
  renderSavedNotesList();
}

function clearNote() {
  if (!confirm(`Clear your ${currentSubject} notes? This cannot be undone.`)) return;
  const notes = loadNotes();
  delete notes[currentSubject];
  saveNotes(notes);
  document.getElementById('notesTextarea').value = '';
  document.getElementById('notesMeta').textContent = 'Cleared';
  renderSavedNotesList();
}

function renderSavedNotesList() {
  const notes = loadNotes();
  const container = document.getElementById('savedNotesList');
  const entries = Object.entries(notes).filter(([k, v]) => v.text && v.text.trim());

  if (!entries.length) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `<h3 style="font-family:Rajdhani,sans-serif;color:var(--olive-dark);margin-bottom:1rem;margin-top:1rem">All Saved Notes</h3>
    <div style="display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
    ${entries.map(([subject, note]) => `
    <div class="saved-note-card" onclick="jumpToNote('${subject}')">
      <div class="snc-subject">${subject}</div>
      <div class="snc-preview">${note.text.substring(0,120)}${note.text.length > 120 ? '...' : ''}</div>
      <div class="snc-date">${note.savedAt ? new Date(note.savedAt).toLocaleDateString('en-IN') : ''}</div>
      <div class="snc-actions">
        <button class="snc-btn" onclick="event.stopPropagation();jumpToNote('${subject}')">✏️ Edit</button>
        <button class="snc-btn del" onclick="event.stopPropagation();deleteNote('${subject}')">🗑️ Delete</button>
      </div>
    </div>`).join('')}
    </div>`;
}

function jumpToNote(subject) {
  saveCurrentNote();
  const tabBtns = document.querySelectorAll('.snote-tab');
  const subjects = ['English','Mathematics','General Knowledge','SSB','General'];
  const idx = subjects.indexOf(subject);
  if (idx >= 0) switchNoteSubject(subject, tabBtns[idx]);
  document.getElementById('notesTextarea').scrollIntoView({behavior:'smooth'});
}

function deleteNote(subject) {
  if (!confirm(`Delete ${subject} notes?`)) return;
  const notes = loadNotes();
  delete notes[subject];
  saveNotes(notes);
  if (currentSubject === subject) {
    document.getElementById('notesTextarea').value = '';
    document.getElementById('notesMeta').textContent = 'Deleted';
  }
  renderSavedNotesList();
}

function exportNotes() {
  const notes = loadNotes();
  let text = '=== DEFENCEPREP AI — MY NOTES ===\n';
  text += `Exported: ${new Date().toLocaleString('en-IN')}\n\n`;
  for (const [subject, note] of Object.entries(notes)) {
    if (note.text && note.text.trim()) {
      text += `\n${'='.repeat(40)}\n${subject.toUpperCase()} NOTES\n${'='.repeat(40)}\n`;
      text += note.text + '\n';
    }
  }
  const blob = new Blob([text], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'defenceprep-notes.txt'; a.click();
  URL.revokeObjectURL(url);
}

// BOOKMARKS
function renderBookmarks() {
  const bookmarks = loadBookmarks();
  const container = document.getElementById('bookmarksContainer');

  if (!bookmarks.length) {
    container.innerHTML = `<div class="empty-bookmarks">
      <div class="icon">🔖</div>
      <p>No bookmarks yet. Save questions from CDS Prep or Mock Test pages.</p>
    </div>`;
    return;
  }

  container.innerHTML = bookmarks.map((bk, i) => {
    const options = bk.options || [];
    return `<div class="bookmark-card">
      <div class="bk-meta">
        <span class="bk-tag">${bk.subject || 'Unknown'}</span>
        ${bk.topic ? `<span class="bk-tag">${bk.topic}</span>` : ''}
        ${bk.year ? `<span class="bk-tag">${bk.year}</span>` : ''}
      </div>
      <div class="bk-question">${bk.question}</div>
      <div class="bk-options">
        ${options.map(opt => {
          const letter = opt.charAt(0);
          const cls = letter === bk.answer ? 'bk-option correct' : 'bk-option';
          return `<div class="${cls}">${opt}${letter === bk.answer ? ' ✓' : ''}</div>`;
        }).join('')}
      </div>
      ${bk.explanation ? `<div style="font-size:0.82rem;color:var(--text-light);background:var(--cream);padding:8px 12px;border-radius:6px;border-left:3px solid var(--gold)">${bk.explanation}</div>` : ''}
      <div class="bk-actions" style="margin-top:0.8rem">
        <button class="btn-remove-bk" onclick="removeBookmark(${i})">🗑️ Remove</button>
      </div>
    </div>`;
  }).join('');
}

function removeBookmark(index) {
  const bookmarks = loadBookmarks();
  bookmarks.splice(index, 1);
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  renderBookmarks();
}

function exportBookmarks() {
  const bookmarks = loadBookmarks();
  if (!bookmarks.length) { alert('No bookmarks to export.'); return; }
  let text = '=== DEFENCEPREP AI — MY BOOKMARKS ===\n';
  text += `Exported: ${new Date().toLocaleString('en-IN')}\n\n`;
  bookmarks.forEach((bk, i) => {
    text += `\nQ${i+1}. [${bk.subject}] ${bk.question}\n`;
    (bk.options || []).forEach(opt => {
      const marker = opt.charAt(0) === bk.answer ? '→ ' : '  ';
      text += `${marker}${opt}\n`;
    });
    if (bk.explanation) text += `Explanation: ${bk.explanation}\n`;
  });
  const blob = new Blob([text], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'defenceprep-bookmarks.txt'; a.click();
  URL.revokeObjectURL(url);
}

// Auto-save on typing
document.addEventListener('DOMContentLoaded', () => {
  loadCurrentNote();
  renderSavedNotesList();

  document.getElementById('notesTextarea').addEventListener('input', () => {
    clearTimeout(autoSaveTimer);
    document.getElementById('notesMeta').textContent = 'Saving...';
    autoSaveTimer = setTimeout(() => saveCurrentNote(), 1500);
  });
});
