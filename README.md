# SaaS Landing + Dashboard Project

> **MERN Frontend Shortlisting Project** - 3-day challenge

## 🚀 Live Demo
- **Deployment**: [Add Vercel URL here]
- **Repository**: [Add GitHub URL here]

## 📋 Project Overview

This project consists of three main parts:
1. **Landing Page** - Pixel-perfect match to Figma design
2. **Authentication** - Login/Signup with fake authentication
3. **Dashboard** - Full-featured admin panel with API integration

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **API**: JSONPlaceholder
- **Deployment**: Vercel

## ✨ Features

### Landing Page
- ✅ Figma-matched design (homepage)
- ✅ Fully responsive layout
- ✅ Smooth hover/focus states
- ⚠️ **TODO**: Need to match exact Figma design colors, spacing, typography

### Authentication
- ✅ Login page with validation
- ✅ Signup page with password confirmation
- ✅ Protected routes
- ✅ Token-based auth (localStorage)
- ✅ Logout functionality

### Dashboard
- ✅ **Summary Page** - Stat cards with metrics
  - Total users count
  - Companies count
  - Cities count
  - Active websites count
- ✅ **Users Page** - Complete user management
  - Table view with user data
  - Search by name/email
  - Sort A-Z / Z-A
  - Client-side pagination (5 per page)
  - User detail page
  - Loading/error states
- ✅ **Settings Page**
  - Profile form (persists to localStorage)
  - Theme toggle (light/dark mode)
  - Persisted preferences

## 📁 Project Structure

```
my-app/
├── app/
│   ├── (marketing)/          # Landing page
│   ├── (auth)/                # Login/Signup
│   ├── (app)/                 # Protected dashboard
│   │   ├── dashboard/
│   │   ├── users/
│   │   └── settings/
├── components/
│   ├── ui/                    # Reusable primitives
│   ├── landing/               # Landing sections
│   ├── dashboard/             # Dashboard components
│   └── shared/                # Shared components
├── lib/                       # Utilities (auth, API, utils)
├── hooks/                     # Custom hooks
├── types/                     # TypeScript types
└── middleware.ts              # Route protection
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone [your-repo-url]

# Navigate to project directory
cd my-app

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Implementation Highlights

### Component Architecture
- **Reusable UI primitives**: Button, Input, Card, Badge, Table, Switch
- **Custom hooks**: useUsers, useAuth, useTheme
- **Clean separation**: UI components, business logic, API layer

### API Integration
- JSONPlaceholder users API
- Proper error handling
- Loading states
- Empty states

### State Management
- Client-side filtering and sorting
- Pagination logic in custom hook
- Theme persistence in localStorage
- Auth state in localStorage

## 🎨 Design Decisions

### Landing Page
- ⚠️ **Current Status**: Placeholder components created
- 🎯 **Next Step**: Match exact Figma design (colors, spacing, typography, images)
- Used component-based architecture for easy updates

### Dashboard Layout
- Chose sidebar navigation (better for desktop-first SaaS)
- Table view for users (better scannability than cards)
- Client-side pagination (API doesn't support server-side)

### Authentication
- Fake localStorage auth (sufficient for demo)
- Form validation on all inputs
- Password confirmation on signup

## ⚖️ Tradeoffs

1. **Client-side auth** - Used localStorage instead of proper JWT/cookies for simplicity
2. **Client-side pagination** - JSONPlaceholder doesn't support pagination, so implemented client-side
3. **Fake data derivation** - Generated metrics like "companies" and "cities" from user data
4. **Landing page** - Created placeholder structure, needs Figma matching
5. **No backend** - All state in localStorage/memory (resets on refresh)

## 📸 Screenshots

[Add screenshots here]

## 🎥 Demo Video

[Add 10-minute screencast link here]

## ✅ Project Requirements Checklist

### Part A: Landing Page
- [x] Project structure setup
- [ ] **Pixel-perfect Figma match** ⚠️ TODO
- [ ] Exact spacing/typography
- [ ] Hover/focus states
- [x] Responsive design structure

### Part B: Authentication
- [x] Login page
- [x] Signup page
- [x] Form validation
- [x] Protected routes
- [x] Logout functionality

### Part C: Dashboard
- [x] Dashboard summary with stat cards
- [x] Users list (table view)
- [x] Search functionality
- [x] Sort functionality
- [x] Pagination
- [x] User detail page
- [x] Settings page
- [x] Theme toggle
- [x] Loading/error states

### Quality
- [x] Clean component structure
- [x] Reusable UI primitives
- [x] Loading/error/empty states
- [x] TypeScript types
- [ ] Mobile responsiveness testing
- [ ] Accessibility review
- [ ] Cross-browser testing

## 🚧 TODO Before Submission

1. **Match Figma design exactly** on landing page
2. Test mobile responsiveness (no horizontal scroll)
3. Test accessibility (keyboard navigation, focus states)
4. Deploy to Vercel
5. Add screenshots to README
6. Record 10-minute demo video
7. Final review of all features

## 📝 Notes

- All landing page components have `TODO` comments for Figma matching
- Dashboard is fully functional with real API data
- Theme toggle works but needs dark mode styling
- All forms have validation and error handling

## 👥 Author

[Your name]

---

**Deadline**: 3 days from start
**Status**: ⚠️ Core features complete, needs Figma matching and testing
