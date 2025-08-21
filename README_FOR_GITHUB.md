# Dev Adventure — Full-Stack PMP App (React + Express + Postgres)

## Structure
- `server/` — Node + Express + pg (connects to Supabase Postgres via `DATABASE_URL`)
- `src/` — Vite + React frontend (wired to `VITE_API_BASE`)

## Local run
```
# server
cd server
cp .env.example .env
npm install
npm start

# client
cd ..
npm install
npm run dev
```
Visit UI at http://localhost:8080

### Tables
Run SQL in `server/sql/schema.sql` on your Postgres.

## Docker
```
export DATABASE_URL="postgresql://postgres:..."
docker compose up --build
```

## GitHub Actions
Basic CI at `.github/workflows/ci.yml`.