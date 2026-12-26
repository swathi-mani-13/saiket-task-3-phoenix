# PHOENIX — Smart Task Management Application

**Tagline:** *RISE. ORGANISE. ACHIEVE.*

## Project Overview

PHOENIX is a modern, responsive Smart Task Management and To-Do List web application built with React.js and Vite. Designed with a Midnight Black, Charcoal, and Antique Gold aesthetic, PHOENIX pairs a cinematic opening experience with a structured Kanban-style productivity dashboard.

## Internship Context

- **Internship:** Saiket Systems — Full Stack Development Internship
- **Task:** Task 3 — Front-End Framework Basics
- **Objective:** Build a component-based, responsive, interactive front-end application using React.js, functional components, hooks (`useState`, `useEffect`, `useMemo`, `useCallback`), and browser `localStorage` persistence.

## Features

- **Cinematic Intro Experience**
  - Original SVG Phoenix emblem (`PhoenixEmblem`) with animated wing-spread reveal, golden light aura, and floating golden particles.
  - Sequential reveal of the **PHOENIX** title and **RISE. ORGANISE. ACHIEVE.** tagline.
  - Includes a **Skip Intro** button (and `Escape` key shortcut), `sessionStorage` tracking so it does not replay on every dashboard interaction, and `prefers-reduced-motion` / manual Reduced Motion support.
- **Productivity Dashboard & Dynamic Statistics**
  - Personalized welcome heading, live formatted date, and dynamic motivational status message.
  - Real-time calculated counters for **Total Tasks**, **Pending Tasks**, **In Progress**, and **Completed**.
- **Full Task Management (CRUD)**
  - **Add Task:** Modal form with title, description, priority (`Low`, `Medium`, `High`), due date, and inline field validation.
  - **View Tasks:** Organized across a 3-column Kanban board (**TO DO**, **IN PROGRESS**, **COMPLETED**) with helpful empty states.
  - **Edit Task:** Update title, description, priority, due date, and status immediately.
  - **Delete Task:** Protected by a confirmation dialog before permanent removal.
  - **Complete / Reopen:** One-click completion toggle and status selector, plus HTML5 drag-and-drop between columns.
- **Navigation Views, Search & Filtering**
  - Sidebar navigation for **Dashboard**, **My Tasks**, **Today**, **Upcoming**, **Completed**, and **Settings**.
  - Real-time search by task title, status filter, and priority filter.
- **Settings & Persistence**
  - Tasks and user settings persist automatically in browser `localStorage` with safe JSON parsing and validation.
  - Settings view supports custom display name, Reduced Motion toggle, Replay Cinematic Intro, and clearing completed tasks.
  - Toast notifications for user actions and responsive mobile navigation drawer.

## Technologies Used

- **React 19** (Functional Components & Hooks)
- **Vite 8** (Build tool & dev server)
- **Lucide React** (UI icons)
- **CSS3** (Custom properties, CSS Grid/Flexbox, keyframe animations)
- **Browser LocalStorage & SessionStorage**

## Project Folder Structure

```text
saiket-task-3-phoenix/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AddTaskModal.jsx
│   │   ├── ConfirmationDialog.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EditTaskModal.jsx
│   │   ├── IntroScreen.jsx
│   │   ├── PhoenixEmblem.jsx
│   │   ├── SearchAndFilters.jsx
│   │   ├── SettingsView.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatisticsCards.jsx
│   │   ├── TaskBoard.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskColumn.jsx
│   │   └── ToastContainer.jsx
│   ├── styles/
│   │   ├── dashboard.css
│   │   ├── global.css
│   │   ├── intro.css
│   │   └── tokens.css
│   ├── utils/
│   │   ├── dateUtils.js
│   │   ├── storage.js
│   │   └── taskUtils.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd saiket-task-3-phoenix
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## How to Run Locally

Start the development server:
```bash
npm run dev
```
Then open the local URL shown in your terminal (typically `http://localhost:5173/`).

Other useful scripts:
- `npm run lint` — Run `oxlint` across the project.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.

## Application Screenshots

> *Add screenshots of the Cinematic Intro, Desktop Kanban Dashboard, Add/Edit Task Modal, and Mobile View here after capturing them from your local browser.*

## Future Improvements

- Task categories/tags and custom sorting options (by due date or priority).
- Recurring tasks and due-date reminder notifications.
- Export/import workspace tasks as JSON or CSV.
- Keyboard shortcuts for quick task creation and navigation.
