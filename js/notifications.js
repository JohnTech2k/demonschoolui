/**
 * Demon School UI - Notifications Page Logic
 * Handles announcement type tabs, form validation, and local preview log.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('notificationForm');
  const logContainer = document.getElementById('announcementLog');
  if (!form || !logContainer) return;

  const tabBtns = document.querySelectorAll('.tab-btn');
  const typeInput = document.getElementById('announcementType');

  const sampleLogs = [
    {
      type: 'Holiday Announcement',
      title: 'Winter Break Schedule (Sample)',
      target: 'All Classes',
      time: 'Today, 08:30 AM',
      color: 'blue',
    },
    {
      type: 'Homework Announcement',
      title: 'Algebra Chapter 4 Exercises (Sample)',
      target: 'Grade 10-A',
      time: 'Yesterday',
      color: 'amber',
    },
  ];

  function renderLogs() {
    logContainer.innerHTML = sampleLogs
      .map(
        (item) => `
        <div class="activity-item">
          <span class="activity-dot ${item.color}"></span>
          <div>
            <div class="activity-text"><strong>${item.title}</strong></div>
            <div class="activity-time">${item.type} • ${item.target} • ${item.time}</div>
          </div>
        </div>
      `
      )
      .join('');
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      typeInput.value = btn.textContent.trim();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const titleEl = document.getElementById('notifTitle');
    const classEl = document.getElementById('notifClass');
    const msgEl = document.getElementById('notifMessage');

    let isValid = true;

    const check = (groupId, ok) => {
      const group = document.getElementById(groupId);
      if (!ok) {
        group.classList.add('has-error');
        isValid = false;
      } else {
        group.classList.remove('has-error');
      }
    };

    check('notifTitleGroup', titleEl.value.trim().length > 0);
    check('notifClassGroup', classEl.value !== '');
    check('notifMessageGroup', msgEl.value.trim().length > 0);

    if (!isValid) return;

    sampleLogs.unshift({
      type: typeInput.value,
      title: titleEl.value.trim(),
      target: classEl.value,
      time: 'Just now (UI Preview)',
      color: 'green',
    });

    renderLogs();
    form.reset();

    if (typeof showToast === 'function') {
      showToast('Announcement previewed locally (no email/API sent).');
    }
  });

  renderLogs();
});
