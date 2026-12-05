# Demon School UI (Phase 1 — Frontend Only)

A modern, responsive school management dashboard built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks or build tools required).

## Features (Phase 1)
- **Dashboard (`index.html`)**: Welcome banner, sample stat cards (Total Students, Total Classes, Notifications, API Status), recent activity feed, and quick actions.
- **Students (`pages/students.html`)**: Student directory table with live search, class filtering, Add Student modal with form validation, and Student Details modal.
- **Notifications (`pages/notifications.html`)**: Tabbed announcement composer (Holiday, Homework, General) with validation and a local preview log.
- **Settings (`pages/settings.html`)**: Application info, FastAPI configuration UI (for Phase 2), appearance settings, and account info.

## Folder Structure
```text
demonschoolui/
├── index.html
├── pages/
│   ├── students.html
│   ├── notifications.html
│   └── settings.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── dashboard.js
│   ├── students.js
│   └── notifications.js
├── assets/
│   ├── images/
│   └── icons/
└── README.md
```

## How to Run Locally
1. Open `index.html` directly in your browser, **or**
2. Serve the folder with any static server (e.g., VS Code Live Server or `python -m http.server 5500`), then visit `http://localhost:5500`.
