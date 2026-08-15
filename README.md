# Task Management System

A modern and responsive Task Management application built with React that lets users create, edit, search, complete, and delete tasks quickly — all without page refreshes.

## Key Features

- Add new tasks instantly (optimistic UI updates).
- Edit existing tasks using the same Add form.
- Delete tasks with confirmation.
- Mark tasks completed using a checkbox and move them between Current and Completed lists automatically.
- Live search by task title.
- Light / Dark theme with persistent preference.
- Responsive layout for desktop, tablet, and mobile.
- Clean, reusable React component structure.

## Task Management Workflow

1. Create a new task using the Add New Task form.
2. The task appears immediately under Currently Tasks.
3. Check the checkbox to move a task to Completed Tasks.
4. Uncheck a completed task to return it to Currently Tasks.
5. Click Edit to load task data into the Add form, make changes and Save.
6. Click Delete and confirm to remove a task.

## Technologies

- React
- JavaScript (ESNext)
- Vite (dev server / build)
- Redux Toolkit + react-redux (state + optimistic updates)
- CSS variables for theming
- json-server (for a simple local REST backend during development)

## Installation

1. Clone the repository and change into the project folder:

```bash
git clone <repo-url>
cd "TO do application"
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. (Optional) Start the local JSON backend used by the app for persistent task data:

```bash
# If a script exists in package.json (commonly "server"), run:
npm run server

# Or start json-server directly (default port 5000):
npx json-server --watch src/tasks.json --port 5000
```

Notes:
- If port `5000` is already in use, either stop the conflicting process or change the port above.
- The app uses optimistic updates in the UI; server persistence is handled by thunks. If you don't run json-server the UI will still behave, but data won't persist across reloads.

## Project Structure

- `src/` — application source
  - `App.jsx` — main app shell (search input and theme toggle)
  - `index.css` — global styles and theme variables
  - `main.jsx` — React entry and Redux provider
  - `tasks.json` — sample data file used by `json-server`
  - `components/` — reusable UI pieces
    - `AddEitTasks.jsx` — Add / Edit task form (single component for both flows)
    - `currentTasks.jsx` — list of active/current tasks
    - `CompletetTask.jsx` — list of completed tasks
  - `store/` — Redux state
    - `store.js` — configure and export the Redux store
    - `api/taskSlice.js` — task slice: async thunks, optimistic reducers, and editing flow

See important files:

- [src/App.jsx](src/App.jsx)
- [src/components/AddEitTasks.jsx](src/components/AddEitTasks.jsx)
- [src/components/currentTasks.jsx](src/components/currentTasks.jsx)
- [src/components/CompletetTask.jsx](src/components/CompletetTask.jsx)
- [src/store/api/taskSlice.js](src/store/api/taskSlice.js)
- [src/index.css](src/index.css)
- [src/tasks.json](src/tasks.json)

## Code Comments

The recent changes include clear, beginner-friendly English comments in new and modified files (for example, the Redux task slice and the Add/Edit form) to explain how optimistic updates and the edit workflow work.

## Responsive Design

The UI is built with responsive layout rules so it works well on:

- Desktop
- Tablet
- Mobile

CSS variables and a grid layout are used to adapt the interface across screen sizes.

## Future Improvements

- User authentication and per-user task lists
- Real database integration (Postgres, MongoDB, Firebase)
- Task categories and better priority handling
- Scheduled reminders / notifications
- Undo / rollback UI for failed optimistic updates
- Improved accessibility and keyboard navigation

---

If you'd like, I can also:

- Add a `CONTRIBUTING.md` with development guidelines
- Add automated tests and a CI configuration
- Implement toast notifications and rollback behavior for failed server requests

Open an issue or request the next improvement and I'll implement it.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
