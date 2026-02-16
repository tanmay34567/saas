# Squid — Next.js Landing + Dashboard

A Next.js App Router project that includes:

- A pixel-styled landing page and marketing pages
- A simple dashboard experience protected by localStorage auth

## Setup

### Prerequisites

- Node.js (recommended: Node 18+)
- npm

### Install

```bash
npm install
```

### Run (dev)

```bash
npm run dev
```

Open:

- `http://localhost:3000`

If `3000` is busy, Next.js will auto-pick another port and print it in the terminal.

## Features Checklist

### Landing / Marketing

- [x] Home page (`/`) with background grid lines + blurred ellipses
- [x] Pricing page (`/pricing`) with monthly/yearly toggle
- [x] FAQ page (`/faq`) responsive layout (2-column on desktop)
- [x] Login (`/login`) + Register (`/register`) screens

### Dashboard (localStorage auth)

- [x] Protected routes: `/dashboard/*` redirects to `/login` when not logged in
- [x] Sidebar navigation (Overview / Users / Settings)
- [x] Logout clears `currentUser` and redirects to `/login`

### Dashboard Overview (`/dashboard`)

- [x] Total users count (derived from JSONPlaceholder users)
- [x] Derived status cards (companies, email domains, websites)
- [x] Loading skeleton state
- [x] Error state + retry

### Users (`/dashboard/user`)

- [x] List view (cards)
- [x] Search by name/email
- [x] Sort A–Z / Z–A
- [x] Client-side pagination
- [x] User detail modal (shows full user info from API)

### Settings (`/dashboard/settings`)

- [x] Basic profile form (display name + email)
- [x] Theme toggle (light/dark)
- [x] Persist profile + theme in `localStorage`

## Screenshots

Add screenshots to `public/` (or a `/screenshots` folder) and link them here.

- Landing
  - `![Landing](./public/screenshots/landing.png)`
- Dashboard Overview
  - `![Dashboard Overview](./public/screenshots/dashboard.png)`
- Users + Modal
  - `![Users](./public/screenshots/users.png)`
  - `![User Modal](./public/screenshots/user-modal.png)`
- Settings
  - `![Settings](./public/screenshots/settings.png)`

## Decisions / Tradeoffs

- **Auth**: uses `localStorage` (`currentUser`) instead of a real auth provider. This keeps setup simple, but is not production-grade.
- **User data**: dashboard uses `https://jsonplaceholder.typicode.com/users` for demo data.
- **UI approach**: landing pages are largely pixel-positioned (design-export style). This preserves the design closely, but is less responsive/maintainable than a fully componentized layout.
- **Theme**: toggles the `dark` class on `<html>` and persists `theme` in localStorage. Some pages are intentionally dark-first.
