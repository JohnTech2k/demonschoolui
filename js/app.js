/**
 * Demon School UI - Shared Application Logic
 * Handles mobile sidebar toggle, toast notifications, and settings form.
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileSidebar();
  initSettingsForm();
  initGlobalSearch();
});

function initMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('sidebarCloseBtn');

  if (!sidebar || !overlay) return;

  const openSidebar = () => {
    sidebar.classList.add('open');
    overlay.classList.add('open');
  };

  const closeSidebar = () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  };

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);
}

function initSettingsForm() {
  const apiForm = document.getElementById('apiSettingsForm');
  if (!apiForm) return;

  apiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('API UI preferences saved locally (no backend connected).');
  });
}

function initGlobalSearch() {
  const globalInput = document.getElementById('globalSearchInput');
  const studentSearch = document.getElementById('studentSearchInput');

  if (!globalInput) return;

  globalInput.addEventListener('input', (e) => {
    // If we are on the Students page, sync with the student table search
    if (studentSearch) {
      studentSearch.value = e.target.value;
      studentSearch.dispatchEvent(new Event('input'));
    }
  });
}

/**
 * Displays a temporary toast message at the bottom-right corner.
 * @param {string} message
 */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
