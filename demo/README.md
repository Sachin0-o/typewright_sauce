# Approval Demo — QA Automation Practice

A small local approval workflow for practicing browser automation with Playwright, REST API validation, RBAC, SQL queries, and transaction/concurrency behavior. It uses Node.js, Express, plain HTML/CSS/JS, and SQLite (`better-sqlite3`). No frontend build step is required.

## Requirements

- Node.js 18 or newer (20 LTS recommended)
- npm

## Setup (Omarchy / Arch Linux or other platforms)

```bash
cd approval-demo
npm install
npm run seed
npm start
```

Open <http://localhost:3000>. The seed command creates `data/app.db`; running it again is safe and preserves existing requests while ensuring the sample users and requests exist. To reset the demo data, stop the server, remove `data/app.db`, and run `npm run seed` again.

## Demo accounts

| User | ID | Role | Assigned manager |
|---|---:|---|---|
| Employee 1 | 1 | employee | Manager 1 (3) |
| Employee 2 | 2 | employee | Manager 2 (4) |
| Manager 1 | 3 | manager | — |
| Manager 2 | 4 | manager | — |
| Admin | 5 | admin | — |

The user switcher is a mock login. API requests use the `X-User-Id` header. This is intentionally not production authentication.

## API quick reference

- `GET /api/health`
- `GET /api/users`
- `GET /api/requests?status=PENDING&orderBy=amount&dir=asc`
- `GET /api/requests/:id`
- `POST /api/requests` — employee only; JSON: `{"reference_code":"APR-2001","title":"Desk","amount":250}`
- `POST /api/requests/:id/approve` — assigned manager only
- `POST /api/requests/:id/reject` — assigned manager only

For protected endpoints send `X-User-Id: 1` (or another seeded ID). Expected error status examples: `400` invalid input/filter, `401` missing/unknown user, `403` role or manager authorization failure, `404` missing request, and `409` duplicate reference or already-processed request.

## Playwright setup and test ideas

Playwright is included as a dev dependency. Install browser binaries once:

```bash
npx playwright install chromium
```

Create `playwright.config.js` with `testDir: './tests'` and `use: { baseURL: 'http://localhost:3000' }`, then add tests using `@playwright/test`. Example ideas:

1. **SELECT** — use `queryAll('SELECT * FROM approval_requests WHERE status = ?', ['PENDING'])` and assert that every returned row is pending.
2. **JOIN** — join `approval_requests` to `users` twice to verify creator and assigned-manager names match the API response.
3. **GROUP BY** — `SELECT status, COUNT(*) AS total FROM approval_requests GROUP BY status` and assert the counts against the seeded dataset.
4. **RBAC** — submit as Employee 1, then verify Employee 2 or Manager 2 receives `403` when trying to approve Employee 1's request; verify Manager 1 can approve it.
5. **Self-approval** — create a request as an employee and verify an attempt by that same user returns `403` (the endpoint also requires manager role, so a manager cannot submit a request in the normal flow).
6. **Concurrency** — send two near-simultaneous approve/reject requests for one pending request as its assigned manager. Exactly one should return `200`; the other should return `409`. Verify exactly one decision audit row exists.
7. **UI validation** — use `data-testid` selectors to switch users, submit invalid amounts, filter statuses, sort amounts, and assert the inline error banner.

The read-only helper at `tests/helpers/db.js` exports `queryAll`, `queryOne`, and `closeDb`. Import `closeDb` in a test module and call it from `afterAll` when that module opens the helper. SQL values should always be passed as parameter arrays; keep table/column names static in test SQL.

## Notes

- SQLite foreign-key enforcement is enabled on both the seed and server connections with `PRAGMA foreign_keys = ON`.
- Approval/rejection runs inside a synchronous SQLite transaction and updates with `WHERE status = 'PENDING'` as a final guard.
- The admin is intentionally read-only for workflow actions in this demo; only employees submit and only assigned managers decide.
- This is a local QA fixture, not a production-ready authentication or approval system.
