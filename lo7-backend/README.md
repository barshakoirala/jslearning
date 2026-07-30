# LO7 Backend — Task Manager API

Express + MongoDB (Mongoose) backend for **Career Development Learning — LO7** (backend skills with the MERN stack: Node.js, Express.js, MongoDB).

## Features

- JWT auth: register, login, `/me`
- Owner-scoped Task CRUD (REST)
- Mongoose schemas, middleware, routing, error handling

## Setup

```bash
cd lo7-backend
cp .env.example .env
# set MONGO_URI and JWT_SECRET
npm install
npm run dev
```

Health: `GET http://127.0.0.1:5001/health`  
(Use port `5001` — macOS often reserves `5000` for AirPlay.)

## API

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Create user |
| POST | `/api/auth/login` | No | Get JWT |
| GET | `/api/auth/me` | Bearer | Current user |

### Tasks (all require `Authorization: Bearer <token>`)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/tasks` | List my tasks |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

Task body fields: `title` (required), `description`, `status` (`todo` \| `doing` \| `done`).

## curl examples

```bash
# Register / login
curl -s -X POST http://127.0.0.1:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Barsha","email":"barsha@example.com","password":"secret123"}'

curl -s -X POST http://127.0.0.1:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"barsha@example.com","password":"secret123"}'

# Save token from the response, then:
TOKEN=paste_token_here

# Create task
curl -s -X POST http://127.0.0.1:5001/api/tasks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Finish LO7","description":"Backend evidence","status":"doing"}'

# List tasks
curl -s http://127.0.0.1:5001/api/tasks \
  -H "Authorization: Bearer $TOKEN"

# Update / get / delete (replace TASK_ID)
curl -s -X PUT http://127.0.0.1:5001/api/tasks/TASK_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"done"}'

curl -s http://127.0.0.1:5001/api/tasks/TASK_ID \
  -H "Authorization: Bearer $TOKEN"

curl -s -X DELETE http://127.0.0.1:5001/api/tasks/TASK_ID \
  -H "Authorization: Bearer $TOKEN"
```

## LO7 screenshot checklist (appendix evidence)

1. **Database schema** — `src/models/User.js`, `src/models/Task.js`
2. **Backend logic / routes** — `src/routes/taskRoutes.js`, `src/controllers/taskController.js`
3. **Auth + middleware** — `src/middleware/auth.js`, auth controller responses
4. **API responses** — Postman/terminal: register, login, create/list/update/delete task
5. **Server + Mongo connected** — terminal boot log
