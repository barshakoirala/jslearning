# LO10 — JavaScript notes (MERN TaskFlow)

How modern JavaScript is used across this project for a dynamic, data-driven app.

## ES6+ concepts

| Concept | Where it shows up |
|---------|-------------------|
| ES modules (`import` / `export`) | `lo8-frontend/src/api/client.js`, pages, backend controllers |
| Destructuring | React props/state handlers; API response fields (`data.tasks`) |
| Arrow functions | Controllers, React handlers, `filter` / `map` callbacks |
| Template literals | API paths like `` `/api/tasks/${id}` `` |
| Array methods (`filter`, `map`, `reduce`) | Task search/status filters in `TasksPage.jsx` |
| Optional chaining / nullish | API error and token helpers |

## Async JavaScript

| Pattern | Where |
|---------|--------|
| `async` / `await` | `lo7-backend` controllers; `AuthContext`; `TasksPage` |
| Promises (via `fetch`) | `lo8-frontend/src/api/client.js` |
| `AbortController` | Task list load cancelled on unmount |
| Shared async helper | `lo8-frontend/src/utils/async.js` (`runAsync`) |
| Per-action pending UI | Disable update/delete while that task request is in flight |

## REST / HTTP integration

| Layer | Role |
|-------|------|
| Frontend `fetch` | JSON requests with `Authorization: Bearer` |
| Express routes | `/api/auth/*`, `/api/tasks/*` |
| Mongoose | `await` create/find/update/delete in controllers |

Flow:

```text
React UI → fetch (async/await) → Express REST → await Mongoose → MongoDB
         ← JSON response ←
```

## Key files for screenshots

- Frontend dynamic UI: `lo8-frontend/src/pages/TasksPage.jsx`
- API client: `lo8-frontend/src/api/client.js`
- Async helper: `lo8-frontend/src/utils/async.js`
- Auth async bootstrap: `lo8-frontend/src/context/AuthContext.jsx`
- Backend async CRUD: `lo7-backend/src/controllers/taskController.js`
