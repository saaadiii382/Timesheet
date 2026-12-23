# Precision Track — Timesheet SaaS

A fresh full-stack starter implementation based on the supplied Timesheet SoaML requirements and Figma direction. Frontend: React/Vite. Backend: Express/Node.js. Database: MongoDB Atlas.

## Included functionality

- Organization registration (first account becomes organization admin) and sign-in using bcrypt password hashing and JWT sessions.
- Organization-scoped data access in API queries.
- Roles: admin, manager, employee; server-side route authorization for privileged operations.
- Project creation, listing, editing and deletion (admin/manager permissions as enforced by API).
- Time entry creation, listing, editing and draft deletion.
- Weekly timesheet submission, open-entry guard, manager approval/rejection with mandatory rejection comment, and employee notifications.
- Team listing and admin-created members.
- Dashboard metrics, project/status time report, notifications and audit log.
- Responsive dashboard UI, navigation, registration/login, forms and error states.

## Requirements

- Node.js 20 LTS or newer (Node 18.18+ should also work with the selected packages).
- npm.
- A MongoDB Atlas cluster and database user.

## Setup (Windows)

1. Extract the ZIP to a folder such as `C:\Projects\precision-track`.
2. Install dependencies from the project root:

   ```bash
   npm install
   npm run install:all
   ```

3. Copy `server/.env.example` to `server/.env` and fill in:
   - `MONGODB_URI`: your Atlas connection string. Replace username/password and cluster host. URL-encode special characters in the database password.
   - `JWT_SECRET`: a long random secret (at least 32 characters).
   - `CLIENT_URL=http://localhost:5173`
4. Copy `client/.env.example` to `client/.env` (default API URL is correct for local development).
5. In MongoDB Atlas, add your current public IP under Network Access and ensure the database user has read/write access to the target database. Avoid leaving broad network access enabled in production.
6. Start both apps from the project root:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:5173`. Register the first organization admin. That account can create projects and invite team members from the Team page.

Backend health check: `http://localhost:5000/api/health`.

## Run separately

```bash
npm run dev --prefix server
npm run dev --prefix client
```

## Important implementation notes

- Never share or commit `.env` files. Only `.env.example` files are included in this archive.
- The first account registered for an email becomes admin of its newly created organization. Additional team members are created by an existing admin.
- Organization isolation is enforced by deriving the organization from the authenticated user, not accepting an organization ID from the browser. This is a starter SaaS security baseline, not a substitute for a production security review.
- Weekly submission expects the selected week start date. The UI submits the current Monday. Entries must be closed before submitting. For the current basic timer workflow, duration is entered in minutes; timer start/stop UI and automated recurring reminders are not included yet.
- Billing/Stripe subscription checkout, CSV export, email delivery, password reset, invitation acceptance, detailed assignment scheduling and full audit-history UI are not implemented in this first build. The original document mentions Stripe/email as external partners; those require provider credentials and a follow-on integration phase.

## API overview

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/dashboard`
- `GET/POST/PATCH/DELETE /api/projects`
- `GET/POST/PATCH/DELETE /api/entries`
- `GET /api/timesheets`, `POST /api/timesheets/submit`, `PATCH /api/timesheets/:id/review`
- `GET/POST /api/team`
- `GET /api/reports/summary`
- `GET/PATCH /api/notifications`
- `GET /api/audit`, `PATCH /api/organization`

All routes except health and auth endpoints require `Authorization: Bearer <token>`.
Precision Track is a web-based project management system designed to track projects, manage tasks, and monitor team activities.
