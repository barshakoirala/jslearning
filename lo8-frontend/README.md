# LO8 Frontend — TaskFlow (React)

React UI for **Career Development Learning — LO8** (frontend development and UI design with React). Connects to the LO7 Task Manager API in [`../lo7-backend`](../lo7-backend).

## Features

- Responsive layout (Syne + Manrope)
- Auth: register / login / logout (`AuthContext` + JWT)
- Protected task board with create, status update, delete
- Loading / empty / error UI states

## Setup

Terminal 1 — backend:

```bash
cd lo7-backend
npm run dev
```

Terminal 2 — frontend:

```bash
cd lo8-frontend
cp .env.example .env
npm install
npm run dev
```

- App: `http://localhost:5173`
- API: `VITE_API_URL=http://127.0.0.1:5001`

## LO8 screenshot checklist

1. **Final UI** — browser: login screen + task board with a few tasks
2. **React components** — `src/pages/TasksPage.jsx`, `src/components/AppLayout.jsx`
3. **Hooks / state** — `src/context/AuthContext.jsx`
4. **API integration** — `src/api/client.js` (`authApi` + `tasksApi`)
