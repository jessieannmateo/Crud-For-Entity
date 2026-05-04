let entities = [
  { id: 1, name: 'Maria Santos',   age: 20, gender: 'Female', email: 'maria@email.com', course: 'BSIT', year: '2nd Year', status: 'Active'   },
  { id: 2, name: 'Juan dela Cruz', age: 22, gender: 'Male',   email: 'juan@email.com',  course: 'BSCS', year: '3rd Year', status: 'Active'   },
  { id: 3, name: 'Ana Reyes',      age: 19, gender: 'Female', email: 'ana@email.com',   course: 'BSIT', year: '1st Year', status: 'Inactive' },
];

let nextId     = 4;
let editingId  = null;
let deletingId = null;
let toastTimer;

/* ── RENDER TABLE ── */
function renderTable() {
  const q    = document.getElementById('searchInput').value.toLowerCase();
  const body = document.getElementById('tableBody');
  const empty = document.getElementById('emptyState');

  const filtered = entities.filter(e =>
    e.name.toLowerCase().includes(q)   ||
    e.email.toLowerCase().includes(q)  ||
    e.course.toLowerCase().includes(q)
  );

  document.getElementById('countLabel').textContent =
    filtered.length + ' record' + (filtered.length !== 1 ? 's' : '');

  if (filtered.length === 0) {
    body.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  body.innerHTML = filtered.map(e => `
    <tr>
      <td class="td-id">#${String(e.id).padStart(3, '0')}</td>
      <td class="td-name">${esc(e.name)}</td>
      <td>${e.age}</td>
      <td><span class="badge badge-${e.gender}">${e.gender}</span></td>
      <td style="font-size:12px;color:var(--ink-soft);">${esc(e.email)}</td>
      <td>${esc(e.course)}</td>
      <td style="font-size:12px;">${e.year}</td>
      <td><span class="badge badge-status-${e.status}">${e.status}</span></td>
      <td>
        <button class="action-btn btn-edit"   onclick="startEdit(${e.id})">Edit</button>
        <button class="action-btn btn-delete" onclick="startDelete(${e.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

/* ── CREATE / UPDATE ── */
function submitForm() {
  const name   = document.getElementById('fName').value.trim();
  const age    = parseInt(document.getElementById('fAge').value);
  const gender = document.getElementById('fGender').value;
  const email  = document.getElementById('fEmail').value.trim();
  const course = document.getElementById('fCourse').value.trim();
  const year   = document.getElementById('fYear').value;
  const status = document.getElementById('fStatus').value;

  if (!name || !age || !gender || !email || !course || !year) {
    showToast('Please fill in all fields.', 'error');
    return;
  }

  if (editingId !== null) {
    const idx = entities.findIndex(e => e.id === editingId);
    entities[idx] = { id: editingId, name, age, gender, email, course, year, status };
    showToast('Entity updated successfully.', 'warn');
    cancelEdit();
  } else {
    entities.push({ id: nextId++, name, age, gender, email, course, year, status });
    showToast('Entity added successfully.', 'success');
    clearForm();
  }

  renderTable();
}

/* ── EDIT ── */
function startEdit(id) {
  const e = entities.find(x => x.id === id);
  if (!e) return;
  editingId = id;

  document.getElementById('fName').value   = e.name;
  document.getElementById('fAge').value    = e.age;
  document.getElementById('fGender').value = e.gender;
  document.getElementById('fEmail').value  = e.email;
  document.getElementById('fCourse').value = e.course;
  document.getElementById('fYear').value   = e.year;
  document.getElementById('fStatus').value = e.status;

  document.getElementById('modeIndicator').className  = 'mode-indicator edit';
  document.getElementById('modeText').textContent     = 'Edit Mode';
  document.getElementById('submitLabel').textContent  = 'Update Entity';
  document.getElementById('cancelBtn').style.display  = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() {
  editingId = null;
  clearForm();
  document.getElementById('modeIndicator').className  = 'mode-indicator create';
  document.getElementById('modeText').textContent     = 'Create Mode';
  document.getElementById('submitLabel').textContent  = 'Add Entity';
  document.getElementById('cancelBtn').style.display  = 'none';
}

/* ── DELETE ── */
function startDelete(id) {
  deletingId = id;
  const e = entities.find(x => x.id === id);
  document.getElementById('modalBody').innerHTML =
    `Are you sure you want to delete <strong>${esc(e.name)}</strong>? This action cannot be undone.`;
  document.getElementById('deleteModal').classList.add('open');
}

function confirmDelete() {
  entities = entities.filter(e => e.id !== deletingId);
  if (editingId === deletingId) cancelEdit();
  closeModal();
  showToast('Entity deleted.', 'error');
  renderTable();
}

function closeModal() {
  deletingId = null;
  document.getElementById('deleteModal').classList.remove('open');
}

/* ── UTILS ── */
function clearForm() {
  ['fName', 'fAge', 'fEmail', 'fCourse'].forEach(id => {
    document.getElementById(id).value = '';
  });
  ['fGender', 'fYear'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('fStatus').value = 'Active';
}

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type + ' show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderTable();

  document.getElementById('deleteModal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
  });
});
