# LO7 Backend — Task Manager API

Express + MongoDB (Mongoose) backend for **Career Development Learning — LO7** (backend skills with the MERN stack).

## What's in this PR (PR2)

JWT authentication + middleware:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected — proves auth middleware)
- `protect` middleware + central `errorHandler`

Task CRUD comes in PR3.

## Setup

```bash
cd lo7-backend
cp .env.example .env
# edit MONGO_URI / JWT_SECRET in .env
npm install
npm run dev
```

Health check: `GET http://localhost:5001/health` (use port `5001` — macOS often reserves `5000` for AirPlay)

## Auth examples

```bash
# Register
curl -s -X POST http://127.0.0.1:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Barsha","email":"barsha@example.com","password":"secret123"}'

# Login
curl -s -X POST http://127.0.0.1:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"barsha@example.com","password":"secret123"}'

# Me (replace TOKEN)
curl -s http://127.0.0.1:5001/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## Screenshot ideas (LO7 evidence)

- `src/routes/authRoutes.js` + `src/controllers/authController.js`
- `src/middleware/auth.js` and `src/middleware/errorHandler.js`
- Register / login / `/me` responses in Postman or terminal
