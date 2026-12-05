/**
 * Demon School UI - Dashboard Page Logic
 * Renders sample recent activity items.
 */

document.addEventListener('DOMContentLoaded', () => {
  const activityList = document.getElementById('recentActivityList');
  if (!activityList) return;

  const sampleActivities = [
    {
      text: 'New student Maya Lin (DS-1001) added to Grade 10-A (Sample)',
      time: '10 minutes ago',
      color: 'green',
    },
    {
      text: 'Homework announcement drafted for Grade 11-A (Sample)',
      time: '1 hour ago',
      color: 'amber',
    },
    {
      text: 'Class roster updated for Grade 12-A (Sample)',
      time: '3 hours ago',
      color: 'blue',
    },
    {
      text: 'System UI initialized in Phase 1 prototype mode',
      time: 'Today, 09:00 AM',
      color: 'blue',
    },
  ];

  activityList.innerHTML = sampleActivities
    .map(
      (item) => `
      <div class="activity-item">
        <span class="activity-dot ${item.color}"></span>
        <div>
          <div class="activity-text">${item.text}</div>
          <div class="activity-time">${item.time}</div>
        </div>
      </div>
    `
    )
    .join('');
});
