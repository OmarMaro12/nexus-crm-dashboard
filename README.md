# Nexus CRM Dashboard

A responsive CRM frontend built with Next.js App Router, TypeScript and Tailwind CSS. It uses local mock data and browser storage; **no backend is required**.

## Included
- Login with email/password validation and Admin / Customer demo roles
- Customer sign-in asks for email first, then password
- Admin dashboard with KPI cards, sales chart, recent activity and upcoming tasks
- Separate customer portal experience
- Customers table with search, status filtering, sorting and pagination
- Dynamic customer details route (`/customers/[id]`)
- Deals pipeline with Lead, Contacted, Proposal, Negotiation, Won and Lost
- Tasks with priority/status badges and due dates
- Settings: profile, notifications and dark/light theme
- Reusable navigation, cards, tables, badges, inputs, modal, dropdown, search, pagination, empty state and skeleton
- Responsive layout, hover states and small animations
- Bonus enhancement: **additional dashboard charts**
- Mock data in `src/lib/data.ts`

## Requirements
Node.js 20.9+ recommended.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Demo access
The login is a frontend-only demo. Choose a role and enter any valid email and a password of at least 6 characters.
- Admin: `admin@nexus.com`
- Customer: `alex@acme.com` (or another valid email)

No real authentication or private data is involved. The demo session is stored in localStorage.

## Build
```bash
npm run build
npm start
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Deploy.

## Project structure
```text
src/
  app/
    login/
    dashboard/
    customers/[id]/
    customers/
    deals/
    tasks/
    settings/
  components/
    app-shell.tsx
    ui.tsx
    charts.tsx
  context/
    app-context.tsx
  lib/
    data.ts
    types.ts
    utils.ts
```

## Architecture
- App Router handles page routing and the dynamic customer route.
- `AppProvider` owns demo session, theme, notification preferences and tasks.
- Reusable UI primitives are centralized in `components/ui.tsx`.
- Mock CRM records are typed and centralized in `lib/data.ts`.
- Client-side state powers search, filters, sorting, pagination, task updates, notes and theme controls.

## Screenshots
Add screenshots of the running application here before submission.
