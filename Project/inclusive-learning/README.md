# Inclusive Learning, Child Development & Educational Support System
STRIVE HACKSPRINT Phase II prototype. **All data is fictional.**

## Run
```bash
npm install
npm start          # http://localhost:3000
npm test           # 10 API tests
```
Demo logins (password `demo123`): `admin`, `teacher`, `parent`, `mentor`, `student`.
Set `SECRET` and `DEMO_PASSWORD` env vars for anything beyond a demo.

## What is real vs simulated
| Area | Status |
|---|---|
| Login, signed tokens, role-based access on the server | Real (demo accounts only, no registration) |
| Progress, observations, transfer, support requests | Real: validated server-side, saved to `server/data.json` |
| Offline: service worker + IndexedDB queue + idempotent sync | Real; also an Online/Offline demo toggle |
| Resource "offline download" | Resource text cached in the browser state; PDFs/videos are demo text only |
| Mentor matching, activities, language bridge | Work, but sessions, registrations and saved items are **browser-local only** |
| Tamil translation | Pre-written demo text. No translation API connected |
| Database | JSON file. PostgreSQL design is in `docs/schema.sql` (not wired in) |
| Frontend | Plain JS single page (`public/index.html`), not React yet |

## Next steps
React + Tailwind port, PostgreSQL via `schema.sql`, registration + parental consent flow, server-side mentor/activity/resource endpoints, real file uploads, translation API.
