# LO10 — Evidence checklist

Screenshots for Career Development Learning — LO10 (JavaScript for dynamic MERN apps).

## UI evidence

- [ ] Task board with **search** and **status filter chips** (counts visible)
- [ ] At least 2–3 tasks in different statuses (`todo` / `doing` / `done`)
- [ ] Optional: a task row showing **Updating…** / disabled controls (async UX)

## Code evidence

- [ ] `lo8-frontend/src/pages/TasksPage.jsx` — filters + `async` handlers
- [ ] `lo8-frontend/src/api/client.js` — `fetch`, JWT, optional `signal`
- [ ] `lo8-frontend/src/utils/async.js` — `runAsync` / abort handling
- [ ] `lo7-backend/src/controllers/taskController.js` or `authController.js` — backend `async`/`await`

## Notes evidence

- [ ] This folder: [JS_NOTES.md](JS_NOTES.md) open in the editor

## How to reproduce the UI shot

```bash
# terminal 1
cd lo7-backend && npm run dev

# terminal 2
cd lo8-frontend && npm run dev
```

Open `http://localhost:5173` → login → Tasks → add tasks → use filters/search.
