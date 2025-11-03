# UniHelp University Marketplace - Complete Application Guide

## Overview
UniHelp is a full-stack Next.js application that creates a university marketplace for students to post offers/needs, browse listings, and communicate with each other.

---

## PROJECT STRUCTURE

### PART 1: DATABASE & BACKEND

#### Location: `lib/db.ts` (In-Memory Database)
This is where all your data is stored. It's currently an in-memory database that works during runtime.

\`\`\`
DATABASE TABLES:
- users: Stores student and admin accounts
- announcements: Stores all offers and needs
- messages: Stores conversations between students
\`\`\`

**To modify the database:**
Edit the interfaces and methods in `lib/db.ts`:
- `User` interface: Add new fields like `phone`, `verified`, etc.
- `Announcement` interface: Add fields like `price`, `image_url`, etc.
- `Message` interface: Already has all needed fields

**Database structure (currently in-memory):**
\`\`\`
USERS TABLE:
- id: unique identifier
- nom: full name
- email: email address
- password_hash: hashed password
- role: "etudiant" or "admin"
- date_inscription: signup date
- two_fa_enabled: two-factor auth flag
- two_fa_secret: 2FA secret

ANNOUNCEMENTS TABLE:
- id: unique identifier
- user_id: who posted it
- titre: title
- description: full description
- type: "offre" (offer) or "demande" (need)
- category: category like "Tutoring", "Housing", etc.
- date_pub: publication date
- status: "active" or "inactive"

MESSAGES TABLE:
- id: unique identifier
- sender_id: who sent it
- receiver_id: who receives it
- contenu: message content
- date_envoi: sent date
- read: if message is read
\`\`\`

---

### PART 2: BACKEND API ROUTES

All backend logic is in `app/api/` directory.

#### Authentication APIs:
**File: `app/api/auth/register/route.ts`**
- POST /api/auth/register
- Creates new user account
- Returns JWT token and user info

**File: `app/api/auth/login/route.ts`**
- POST /api/auth/login
- Validates email/password
- Supports 2FA
- Returns JWT token

**File: `app/api/auth/verify-2fa/route.ts`**
- POST /api/auth/verify-2fa
- Verifies 2FA code
- Returns final JWT token

#### Announcements APIs:
**File: `app/api/announcements/route.ts`**
- GET /api/announcements
- Fetches all announcements with user info
- Initializes sample data on first call

**File: `app/api/announcements/create/route.ts`**
- POST /api/announcements/create
- Creates new announcement
- Body: { user_id, titre, description, type, category }

**File: `app/api/announcements/my-announcements/route.ts`**
- GET /api/announcements/my-announcements
- Fetches user's own announcements

**File: `app/api/announcements/[id]/delete/route.ts`**
- DELETE endpoint for removing announcements

#### Messages APIs:
**File: `app/api/messages/route.ts`**
- GET /api/messages
- Fetches messages for current user

**File: `app/api/messages/send/route.ts`**
- POST /api/messages/send
- Sends message between users
- Body: { sender_id, receiver_id, contenu }

#### Users API:
**File: `app/api/users/route.ts`**
- GET /api/users
- Fetches all users (used for messaging)

---

### PART 3: FRONTEND PAGES

#### Public Pages:
**File: `app/page.tsx`**
- Home page with landing content
- Shows features and categories
- Links to browse, login, register

#### Authentication Pages:
**File: `app/register/page.tsx`**
- User registration form
- Client component
- Validates form data
- Calls /api/auth/register

**File: `app/login/page.tsx`**
- User login form
- Handles 2FA flow
- Calls /api/auth/login and /api/auth/verify-2fa

#### Protected Pages (Require Login):
**File: `app/dashboard/page.tsx`**
- User dashboard
- Shows user's announcements
- Quick action cards
- Requires authentication (uses AuthGuard)

**File: `app/browse/page.tsx`**
- Browse all announcements
- Search functionality
- Filter by type (offers/needs)
- Message other users

**File: `app/publish/page.tsx`**
- Create new announcement
- Choose type (offer/need)
- Select category
- Add title and description

**File: `app/messages/page.tsx`**
- Real-time messaging system
- List of conversations
- Chat interface
- Send/receive messages

**File: `app/announcements/[id]/page.tsx`**
- View single announcement details
- See poster info
- Message sender button

#### Admin Pages:
**File: `app/admin/page.tsx`**
- Admin dashboard
- Manage users
- Delete announcements
- View platform stats

---

### PART 4: UTILITIES & HELPERS

**File: `lib/auth.ts`**
Authentication utilities:
- `hashPassword(password)`: Hashes password using SHA256
- `verifyPassword(password, hash)`: Verifies password
- `generateToken(userId)`: Creates JWT token
- `verifyToken(token)`: Validates JWT token
- `generateTwoFASecret()`: Creates 2FA secret
- `generateTwoFACode()`: Creates 6-digit code

**File: `lib/types.ts`**
TypeScript interfaces:
- `User`: User data type
- `Announcement`: Announcement data type
- `Message`: Message data type
- `AuthSession`: Auth session type

**File: `lib/sample-data.ts`**
Sample data initialization - creates demo users and announcements

**File: `lib/db-init.ts`**
Database initialization - ensures sample data is loaded

**File: `components/auth-guard.tsx`**
Auth guard component - protects pages requiring login

---

## HOW TO RUN THE APP

### Prerequisites:
- Node.js 18+ installed
- npm or yarn

### Installation & Running:

1. **Clone/Download the project**
   \`\`\`bash
   cd unihelp-app
   \`\`\`

2. **Install dependencies** (already included, but if needed):
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**:
   \`\`\`
   http://localhost:3000
   \`\`\`

### Demo Accounts Ready to Use:

**Admin Account:**
- Email: admin@university.edu
- Password: admin123

**Student Accounts:**
- Email: alice@university.edu / Password: student123
- Email: bob@university.edu / Password: student123
- Email: carol@university.edu / Password: student123

---

## HOW TO MODIFY & DEBUG

### Modifying Database Structure:

1. **Edit `lib/db.ts`**:
   \`\`\`typescript
   // Add new field to User
   interface User {
     // ... existing fields ...
     phone?: string;  // <-- ADD HERE
   }
   
   // Update createUser method
   createUser(user: Omit<User, "id">) {
     const id = Math.random().toString(36).substring(7)
     const newUser = { ...user, id, phone: user.phone }  // <-- ADD HERE
     // ...
   }
   \`\`\`

2. **Update sample data in `lib/db-init.ts`**:
   \`\`\`typescript
   const admin = db.createUser({
     // ... existing ...
     phone: "555-1234"  // <-- ADD HERE
   })
   \`\`\`

3. **Test the change**: Restart server and check if new field appears

### Adding New API Endpoint:

1. **Create route file** in `app/api/your-route/route.ts`:
   \`\`\`typescript
   import { NextResponse } from "next/server"
   import { db } from "@/lib/db"

   export async function GET(request: Request) {
     try {
       // Your logic here
       return NextResponse.json({ data: "result" })
     } catch (error) {
       return NextResponse.json({ error: "Failed" }, { status: 500 })
     }
   }
   \`\`\`

2. **Call from frontend**:
   \`\`\`typescript
   const response = await fetch("/api/your-route")
   const data = await response.json()
   \`\`\`

### Adding Debug Logs:

Use console.log with "[v0]" prefix to debug:

\`\`\`typescript
// In any file
console.log("[v0] Variable name:", variableName)
console.log("[v0] API response:", response.json())
console.log("[v0] Error:", error.message)
\`\`\`

Logs appear in:
- Browser console (for client components)
- Terminal (for server components/API routes)

### Common Issues & Fixes:

**Issue: 404 on API route**
- Check file path matches URL
- Ensure export `async function GET/POST`
- Restart dev server

**Issue: Database not saving**
- Data is in-memory, clears on restart
- To persist: need to integrate with MySQL/PostgreSQL

**Issue: Login not working**
- Check email exists in `lib/db-init.ts`
- Verify password matches (see demo accounts)
- Check browser console for errors

**Issue: Pages require login not working**
- Ensure token stored in localStorage
- Check `components/auth-guard.tsx`
- Verify middleware.ts is present

---

## FRONTEND-BACKEND CONNECTION FLOW

### Registration Flow:
1. User fills form on `/register`
2. Form calls `POST /api/auth/register`
3. Backend creates user in `db`
4. Returns JWT token
5. Frontend stores token + user in localStorage
6. Redirects to `/dashboard`

### Browsing Flow:
1. User visits `/browse`
2. Page calls `GET /api/announcements`
3. Backend fetches all announcements from `db`
4. Returns with user info enriched
5. Frontend displays list with search/filter

### Messaging Flow:
1. User clicks "Message" on announcement
2. Navigates to `/messages?recipient=[id]`
3. Page fetches messages from `GET /api/messages`
4. User types and sends message
5. Calls `POST /api/messages/send`
6. Backend creates message in `db`
7. Frontend refreshes and shows new message

---

## CONNECTING TO REAL DATABASE

To upgrade from in-memory to MySQL/PostgreSQL:

### Step 1: Replace `lib/db.ts` with actual database client
\`\`\`typescript
import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

// Replace Map-based methods with SQL queries
\`\`\`

### Step 2: Update `.env.local`
\`\`\`
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=unihelp
\`\`\`

### Step 3: No changes needed to frontend or API routes!
The abstraction layer (`db` interface) stays the same.

---

## DEPLOYMENT

### Deploy to Vercel (Recommended):

1. Push code to GitHub
2. Go to vercel.com
3. Import GitHub repo
4. Add environment variables (if using real database)
5. Deploy!

### Deploy to Other Services:
- Use `npm run build` to create production build
- `npm run start` to run production server
- Supports any Node.js hosting (AWS, DigitalOcean, etc.)

---

## KEY FILES SUMMARY

| File | Purpose |
|------|---------|
| `lib/db.ts` | In-memory database with all data operations |
| `lib/auth.ts` | Password hashing, JWT, 2FA utilities |
| `lib/types.ts` | TypeScript interfaces for type safety |
| `app/api/**` | All backend API routes |
| `app/**/page.tsx` | All frontend pages |
| `components/` | Reusable UI components |
| `middleware.ts` | Global middleware (could add auth checks) |

---

## NEXT STEPS

1. **Add Persistence**: Connect to MySQL/PostgreSQL
2. **Add Email**: Send confirmation emails
3. **Add Images**: Allow users to upload images
4. **Add Payments**: Integrate Stripe for paid listings
5. **Add Reviews**: Rating system for users
6. **Add Notifications**: Real-time alerts

---

## SUPPORT

To debug issues:
1. Check browser DevTools Console (Ctrl+Shift+K)
2. Check Terminal for server errors
3. Look for "[v0]" debug logs
4. Verify database structure in `lib/db.ts`
5. Test API routes directly with curl or Postman

Good luck! The app is fully functional and ready to use!
