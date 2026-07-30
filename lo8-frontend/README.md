# LO8 Frontend — TaskFlow (React)

React UI for **Career Development Learning — LO8** (frontend + UI design with React). Talks to the LO7 Task Manager API in [`../lo7-backend`](../lo7-backend).

## PR1 (this branch)

Scaffold + UI shell:

- Vite + React
- React Router pages: `/`, `/login`, `/register`, `/tasks`
- Shared layout + responsive base styles
- Auth forms and task CRUD come in PR2 / PR3

## Setup

```bash
cd lo8-frontend
cp .env.example .env
npm install
npm run dev
```

App: `http://localhost:5173`  
API URL (later PRs): `VITE_API_URL` → `http://127.0.0.1:5001`

## Screenshot ideas (early)

- Browser shell / home panel
- `src/App.jsx` routing
- `src/components/AppLayout.jsx` layout component
