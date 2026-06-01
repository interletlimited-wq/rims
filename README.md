# RIMS Demo — Phase 0 (Foundation)

Interactive prototype of the Research & Innovation Management System (RIMS).
Confidential · Property of Interlet Limited.

## Run locally (WSL)
```bash
cd /var/projects/rims-demo
npm install
npm run dev
```
Then open the printed URL (default http://localhost:5173).

> The dev server uses port 5173, so it will not conflict with your app on port 80.

## What's in Phase 0
- App shell with sidebar + **role switcher** (top-right): Government, University, Innovator, Public.
- Live dashboards reading from rich seeded demo data.
- In-memory store persisted to localStorage ("Reset demo data" in the sidebar restores the seed).

## Build order (see SRS)
Phase 1 Government · Phase 2 University setup · Phase 3 Innovator · Phase 4 Career Guidance · Phase 5 Research & Committees · Phase 6 Polish.

## Stack
Vite + React 18 (JS), React Router, Tailwind CSS, lucide-react, Context + useReducer.
