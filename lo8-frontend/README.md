# LO8 Frontend — TaskFlow (React)

React UI for **Career Development Learning — LO8** (frontend + UI design with React). Talks to the LO7 Task Manager API in [`../lo7-backend`](../lo7-backend).

## PR2 (this branch)

Auth with React hooks / context:

- `AuthContext` — login, register, logout, bootstrap `/me`
- API client with JWT in `localStorage`
- Login / Register forms
- Protected `/tasks` + guest-only auth pages

Task CRUD UI comes in PR3.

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

## Screenshot ideas (LO8)

- Login / Register UI in the browser
- `src/context/AuthContext.jsx` (hooks + state)
- `src/api/client.js` + `src/pages/LoginPage.jsx`
