# LO7 Backend — Task Manager API

Express + MongoDB (Mongoose) backend for **Career Development Learning — LO7** (backend skills with the MERN stack).

## PR1 (this branch)

Scaffold + database connection + Mongoose schemas:

- `User` — name, email, password
- `Task` — title, description, status (`todo` | `doing` | `done`), user ref

Auth routes and Task CRUD come in later PRs.

## Setup

```bash
cd lo7-backend
cp .env.example .env
# edit MONGO_URI / JWT_SECRET in .env
npm install
npm run dev
```

Health check: `GET http://localhost:5001/health` (use port `5001` — macOS often reserves `5000` for AirPlay)

## Screenshot ideas (LO7 evidence)

- `src/models/User.js` and `src/models/Task.js` (database schema)
- `src/config/db.js` + server boot log showing MongoDB connected
- Project folder structure under `lo7-backend/src/`
