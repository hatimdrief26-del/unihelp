# UniHelp Project Structure - Visual Guide

\`\`\`
UniHelp University Marketplace
│
├── 📁 app/                              # Next.js App Router
│   ├── 📁 api/                          # Backend API Routes
│   │   ├── 📁 auth/
│   │   │   ├── register/route.ts        ← POST: Create user account
│   │   │   ├── login/route.ts           ← POST: User login + 2FA
│   │   │   └── verify-2fa/route.ts      ← POST: Verify 2FA code
│   │   │
│   │   ├── 📁 announcements/
│   │   │   ├── route.ts                 ← GET: All announcements
│   │   │   ├── 📁 create/
│   │   │   │   └── route.ts             ← POST: Create announcement
│   │   │   ├── 📁 my-announcements/
│   │   │   │   └── route.ts             ← GET: User's announcements
│   │   │   ├── 📁 [id]/
│   │   │   │   ├── 📁 delete/
│   │   │   │   │   └── route.ts         ← DELETE: Remove announcement
│   │   │   │   └── ...other endpoints
│   │   │
│   │   ├── 📁 messages/
│   │   │   ├── route.ts                 ← GET: User messages
│   │   │   └── 📁 send/
│   │   │       └── route.ts             ← POST: Send message
│   │   │
│   │   └── 📁 users/
│   │       └── route.ts                 ← GET: All users
│   │
│   ├── 📁 admin/
│   │   └── page.tsx                     [PROTECTED] Admin dashboard
│   │
│   ├── 📁 announcements/
│   │   └── [id]/
│   │       └── page.tsx                 [PROTECTED] View announcement
│   │
│   ├── 📁 browse/
│   │   ├── page.tsx                     [PROTECTED] Browse listings
│   │   └── loading.tsx                  Loading skeleton
│   │
│   ├── 📁 dashboard/
│   │   └── page.tsx                     [PROTECTED] User dashboard
│   │
│   ├── 📁 login/
│   │   └── page.tsx                     [PUBLIC] Login form
│   │
│   ├── 📁 messages/
│   │   ├── page.tsx                     [PROTECTED] Messaging UI
│   │   └── loading.tsx                  Loading skeleton
│   │
│   ├── 📁 publish/
│   │   └── page.tsx                     [PROTECTED] Create announcement
│   │
│   ├── 📁 register/
│   │   └── page.tsx                     [PUBLIC] Registration form
│   │
│   ├── page.tsx                         [PUBLIC] Home/Landing page
│   ├── layout.tsx                       Root layout wrapper
│   ├── error.tsx                        Error boundary
│   ├── not-found.tsx                    404 page
│   └── globals.css                      Global styles & theme
│
├── 📁 lib/                              # Backend Utilities
│   ├── db.ts                            ★ DATABASE (In-Memory)
│   │   ├── Users table (Map)
│   │   ├── Announcements table (Map)
│   │   ├── Messages table (Map)
│   │   └── Methods: create*, get*, update*, delete*
│   │
│   ├── auth.ts                          Authentication utilities
│   │   ├── hashPassword()
│   │   ├── verifyPassword()
│   │   ├── generateToken()
│   │   ├── verifyToken()
│   │   └── generateTwoFA*()
│   │
│   ├── types.ts                         TypeScript Interfaces
│   │   ├── User
│   │   ├── Announcement
│   │   ├── Message
│   │   └── AuthSession
│   │
│   ├── db-init.ts                       Initialize sample data
│   │   └── ensureDataInitialized()
│   │
│   ├── sample-data.ts                   Demo users & announcements
│   │   └── initializeSampleData()
│   │
│   └── utils.ts                         Utility functions
│       └── cn() - class name merging
│
├── 📁 components/
│   ├── auth-guard.tsx                   Protect pages (require login)
│   └── 📁 ui/                           shadcn UI Components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── dropdown-menu.tsx
│       └── ... more UI components
│
├── 📁 hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
│
├── 📄 middleware.ts                     Global middleware
│   └── Request/response processing
│
├── 📁 public/                           Static assets
│
├── 📄 package.json                      Dependencies
├── 📄 tsconfig.json                     TypeScript config
├── 📄 next.config.mjs                   Next.js config
│
└── 📁 Documentation/                    (Added)
    ├── COMPLETE_APP_GUIDE.md            Full documentation
    ├── DATABASE_SCHEMA.sql              SQL schema
    ├── API_EXAMPLES.md                  API reference
    ├── QUICK_START.md                   Quick start
    ├── FILE_LOCATIONS_REFERENCE.md      File guide
    └── PROJECT_STRUCTURE.md             This file

\`\`\`

---

## Data Flow Architecture

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                       FRONTEND (React)                       │
├─────────────────────────────────────────────────────────────┤
│ Pages (*.tsx)                                               │
│  ├─ app/page.tsx (Home)                                     │
│  ├─ app/login/page.tsx (Login)                              │
│  ├─ app/register/page.tsx (Register)                        │
│  ├─ app/dashboard/page.tsx (Dashboard) ← needs auth         │
│  ├─ app/browse/page.tsx (Browse) ← needs auth              │
│  ├─ app/publish/page.tsx (Publish) ← needs auth            │
│  ├─ app/messages/page.tsx (Messages) ← needs auth          │
│  └─ app/admin/page.tsx (Admin) ← needs admin               │
│                                                              │
│ Components:                                                  │
│  ├─ components/auth-guard.tsx (Protects pages)              │
│  ├─ components/ui/* (UI components)                         │
│  └─ Stored: localStorage (token, user info)                │
└────────────────────────────────────────────────────────────┘
                            ↕
              HTTP Requests (fetch/API calls)
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Next.js API)                     │
├─────────────────────────────────────────────────────────────┤
│ Route Handlers (app/api/*/route.ts)                         │
│  ├─ POST /api/auth/register                                 │
│  ├─ POST /api/auth/login                                    │
│  ├─ POST /api/auth/verify-2fa                               │
│  ├─ GET  /api/announcements                                 │
│  ├─ POST /api/announcements/create                          │
│  ├─ POST /api/messages/send                                 │
│  ├─ GET  /api/messages                                      │
│  └─ GET  /api/users                                         │
│                                                              │
│ Utilities (lib/*.ts):                                        │
│  ├─ lib/auth.ts (Password, JWT, 2FA)                        │
│  ├─ lib/types.ts (TypeScript interfaces)                    │
│  ├─ lib/db-init.ts (Sample data setup)                      │
│  └─ middleware.ts (Global middleware)                       │
└────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE (In-Memory)                       │
├─────────────────────────────────────────────────────────────┤
│ lib/db.ts (Database class with Maps)                        │
│  ├─ users Map:                                              │
│  │   {id: {nom, email, password_hash, role, ...}}          │
│  │                                                          │
│  ├─ announcements Map:                                      │
│  │   {id: {user_id, titre, description, type, ...}}        │
│  │                                                          │
│  └─ messages Map:                                           │
│      {id: {sender_id, receiver_id, contenu, ...}}          │
│                                                              │
│ Methods:                                                     │
│  ├─ createUser, getUserByEmail, getAllUsers, ...           │
│  ├─ createAnnouncement, getAnnouncementById, ...           │
│  ├─ createMessage, getMessagesBetween, ...                 │
│  └─ updateUser, deleteAnnouncement, etc.                   │
└─────────────────────────────────────────────────────────────┘

\`\`\`

---

## Authentication Flow

\`\`\`
1. USER REGISTRATION
   ┌─────────────┐
   │ User fills  │
   │ register    │
   │ form        │
   └──────┬──────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ POST /api/auth/register      │
   └──────────────────────────────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ Backend:                     │
   │ - Validate input             │
   │ - Check email exists         │
   │ - Hash password              │
   │ - Create user in db          │
   │ - Generate JWT token         │
   └──────────────────────────────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ Response:                    │
   │ {token, user}                │
   └──────────────────────────────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ Frontend:                    │
   │ - Save token to localStorage │
   │ - Save user info             │
   │ - Redirect to dashboard      │
   └──────────────────────────────┘

2. USER LOGIN
   ┌─────────────┐
   │ User enters │
   │ email +     │
   │ password    │
   └──────┬──────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ POST /api/auth/login         │
   └──────────────────────────────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ Backend:                     │
   │ - Find user by email         │
   │ - Verify password hash       │
   │ - Check 2FA enabled?         │
   └──────────────────────────────┘
          │
       ┌──┴──┐
       │     │
   (2FA?) (No 2FA)
       │     │
       ↓     ↓
   [2FA     [Direct
    Flow]    Login]
       │     │
       └──┬──┘
          ↓
   ┌──────────────────────────────┐
   │ Response:                    │
   │ {token, user}                │
   └──────────────────────────────┘
          │
          ↓
   ┌──────────────────────────────┐
   │ Frontend: Save & redirect    │
   └──────────────────────────────┘

\`\`\`

---

## Page Protection Flow

\`\`\`
Protected Page (e.g., /dashboard)
         │
         ↓
   ┌─────────────────────────────────────┐
   │ <AuthGuard>                         │
   │   <DashboardContent />              │
   │ </AuthGuard>                        │
   └─────────────────────────────────────┘
         │
         ↓
   ┌─────────────────────────────────────┐
   │ Check localStorage:                 │
   │ - authToken exists?                 │
   │ - user info exists?                 │
   └─────────────────────────────────────┘
         │
    ┌────┴─────┐
    │           │
   YES         NO
    │           │
    ↓           ↓
[Show Page] [Redirect to /login]
\`\`\`

---

## Announcement Posting Flow

\`\`\`
1. User clicks "Post Announcement"
   ↓
2. Navigate to /publish (protected)
   ↓
3. Fill form:
   - Choose type (Offer/Need)
   - Select category
   - Enter title
   - Enter description
   ↓
4. Submit form
   ↓
5. POST /api/announcements/create
   {user_id, titre, description, type, category}
   ↓
6. Backend:
   - Validate all fields
   - Check user exists
   - Create in database
   ↓
7. Return announcement object
   ↓
8. Frontend:
   - Show success message
   - Redirect to dashboard
   ↓
9. User sees new announcement in their list
\`\`\`

---

## Key Statistics

\`\`\`
Files:
  - Backend API routes: 8
  - Frontend pages: 9
  - Components: 15+
  - Database tables: 3 (Users, Announcements, Messages)
  - TypeScript interfaces: 4

Lines of Code (approx):
  - Database logic: 150 lines
  - API routes: 300 lines
  - Frontend pages: 800 lines
  - Components: 200 lines
  - Utilities: 150 lines
  - Total: ~1,600 lines

Features:
  ✓ User registration & login
  ✓ Two-factor authentication (2FA)
  ✓ Post offers and needs
  ✓ Browse announcements
  ✓ Search and filter
  ✓ Direct messaging
  ✓ Admin dashboard
  ✓ User management
  ✓ Category system
  ✓ Date tracking
\`\`\`

---

## For Production

To upgrade from in-memory database:

\`\`\`
Current: 
  lib/db.ts → Map-based storage (in-memory)

Production:
  lib/db.ts → MySQL/PostgreSQL queries
  
No other files need to change! Same interface.
\`\`\`

---

**The entire app structure is designed to be:**
- Easy to understand
- Easy to modify
- Easy to scale
- Ready for production

Happy coding! 🚀
