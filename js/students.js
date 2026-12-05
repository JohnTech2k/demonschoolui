/**
 * Demon School UI - Students Page Logic
 * Handles sample student data, search, class filtering, add modal, and details view.
 */

document.addEventListener('DOMContentLoaded', () => {
  const tableBody = document.getElementById('studentsTableBody');
  if (!tableBody) return;

  // Local sample data only
  let students = [
    { id: 'DS-1001', name: 'Maya Lin', className: 'Grade 10-A', email: 'maya.lin@demonschool.edu', status: 'Active' },
    { id: 'DS-1002', name: 'Lucas Vance', className: 'Grade 10-B', email: 'lucas.vance@demonschool.edu', status: 'Active' },
    { id: 'DS-1003', name: 'Elena Rostova', className: 'Grade 11-A', email: 'elena.rostova@demonschool.edu', status: 'Pending' },
    { id: 'DS-1004', name: 'Noah Sterling', className: 'Grade 12-A', email: 'noah.sterling@demonschool.edu', status: 'Active' },
    { id: 'DS-1005', name: 'Aria Patel', className: 'Grade 10-A', email: 'aria.patel@demonschool.edu', status: 'Inactive' },
    { id: 'DS-1006', name: 'Ethan Brooks', className: 'Grade 11-A', email: 'ethan.brooks@demonschool.edu', status: 'Active' },
  ];

  const searchInput = document.getElementById('studentSearchInput');
  const classFilter = document.getElementById('classFilterSelect');
  const emptyState = document.getElementById('studentsEmptyState');
  const countLabel = document.getElementById('studentCountLabel');

  // Modals
  const addModal = document.getElementById('addStudentModal');
  const viewModal = document.getElementById('viewStudentModal');
  const addForm = document.getElementById('addStudentForm');

  function getStatusBadgeClass(status) {
    if (status === 'Active') return 'badge-success';
    if (status === 'Pending') return 'badge-warning';
    return 'badge-neutral';
  }

  function getInitials(name) {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  function renderStudents() {
    const query = (searchInput.value || '').trim().toLowerCase();
    const selectedClass = classFilter.value;

    const filtered = students.filter((s) => {
      const matchesClass = selectedClass === 'all' || s.className === selectedClass;
      const matchesQuery =
        !query ||
        s.name.toLowerCase().includes(query) ||
        s.id.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query);
      return matchesClass && matchesQuery;
    });

    countLabel.textContent = `Showing ${filtered.length} of ${students.length} students`;

    if (filtered.length === 0) {
      tableBody.innerHTML = '';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    tableBody.innerHTML = filtered
      .map(
        (s) => `
        <tr>
          <td>
            <div class="student-name-cell">
              <div class="student-avatar-sm">${getInitials(s.name)}</div>
              <span>${s.name}</span>
            </div>
          </td>
          <td><code>${s.id}</code></td>
          <td>${s.className}</td>
          <td>${s.email}</td>
          <td><span class="badge ${getStatusBadgeClass(s.status)}">${s.status}</span></td>
          <td>
            <button class="btn btn-secondary btn-sm view-student-btn" data-id="${s.id}">View</button>
          </td>
        </tr>
      `
      )
      .join('');

    document.querySelectorAll('.view-student-btn').forEach((btn) => {
      btn.addEventListener('click', () => openViewModal(btn.dataset.id));
    });
  }

  function openViewModal(studentId) {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    const body = document.getElementById('viewStudentBody');
    body.innerHTML = `
      <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 18px;">
        <div class="profile-avatar" style="width: 48px; height: 48px; font-size: 1rem;">${getInitials(student.name)}</div>
        <div>
          <h4 style="font-size: 1.1rem; font-weight: 700;">${student.name}</h4>
          <p style="color: var(--text-muted); font-size: 0.86rem;">${student.id} • ${student.className}</p>
        </div>
      </div>
      <div style="display: grid; gap: 10px; font-size: 0.9rem;">
        <div><strong>Email:</strong> ${student.email}</div>
        <div><strong>Status:</strong> <span class="badge ${getStatusBadgeClass(student.status)}">${student.status}</span></div>
        <div><strong>Data Source:</strong> Local Sample Data (Phase 1)</div>
      </div>
    `;
    viewModal.classList.add('open');
  }

  // Filter listeners
  searchInput.addEventListener('input', renderStudents);
  classFilter.addEventListener('change', renderStudents);

  // Add Student Modal Controls
  document.getElementById('openAddStudentBtn').addEventListener('click', () => {
    addForm.reset();
    document.querySelectorAll('.form-group.has-error').forEach((g) => g.classList.remove('has-error'));
    addModal.classList.add('open');
  });

  const closeAddModal = () => addModal.classList.remove('open');
  document.getElementById('closeAddModalBtn').addEventListener('click', closeAddModal);
  document.getElementById('cancelAddModalBtn').addEventListener('click', closeAddModal);

  const closeViewModal = () => viewModal.classList.remove('open');
  document.getElementById('closeViewModalBtn').addEventListener('click', closeViewModal);
  document.getElementById('doneViewModalBtn').addEventListener('click', closeViewModal);

  // Form Validation & Submission
  addForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameEl = document.getElementById('studentName');
    const idEl = document.getElementById('studentId');
    const classEl = document.getElementById('studentClass');
    const emailEl = document.getElementById('studentEmail');
    const statusEl = document.getElementById('studentStatus');

    let isValid = true;

    const validateField = (el, groupId, condition) => {
      const group = document.getElementById(groupId);
      if (!condition) {
        group.classList.add('has-error');
        isValid = false;
      } else {
        group.classList.remove('has-error');
      }
    };

    validateField(nameEl, 'groupName', nameEl.value.trim().length > 0);
    validateField(idEl, 'groupId', idEl.value.trim().length > 0);
    validateField(classEl, 'groupClass', classEl.value !== '');
    validateField(emailEl, 'groupEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim()));

    if (!isValid) return;

    students.unshift({
      id: idEl.value.trim(),
      name: nameEl.value.trim(),
      className: classEl.value,
      email: emailEl.value.trim(),
      status: statusEl.value,
    });

    closeAddModal();
    renderStudents();
    if (typeof showToast === 'function') {
      showToast('Student added to local sample list.');
    }
  });

  renderStudents();
});
