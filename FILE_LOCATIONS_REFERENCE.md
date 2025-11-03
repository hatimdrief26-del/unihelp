# UniHelp - File Locations & Quick Reference

## COMPLETE FILE MAP

### DATABASE LAYER
**File:** `lib/db.ts`
- Contains in-memory database with Users, Announcements, Messages
- All data stored in Map data structures
- Methods: createUser, getUserByEmail, getAnnouncementById, createMessage, etc.
- **TO MODIFY DATABASE**: Edit this file first

### AUTHENTICATION
**Files:**
- `lib/auth.ts` - Password hashing, JWT, 2FA functions
- `app/api/auth/register/route.ts` - User registration endpoint
- `app/api/auth/login/route.ts` - User login endpoint
- `app/api/auth/verify-2fa/route.ts` - 2FA verification endpoint

### DATA & TYPES
**Files:**
- `lib/types.ts` - TypeScript interfaces (User, Announcement, Message, AuthSession)
- `lib/db-init.ts` - Initialize sample data function
- `lib/sample-data.ts` - Demo users and announcements

### API ENDPOINTS
**Announcements:**
- `app/api/announcements/route.ts` - GET all announcements
- `app/api/announcements/create/route.ts` - POST new announcement
- `app/api/announcements/my-announcements/route.ts` - GET user's announcements
- `app/api/announcements/[id]/delete/route.ts` - DELETE announcement

**Messages:**
- `app/api/messages/route.ts` - GET user messages
- `app/api/messages/send/route.ts` - POST new message

**Users:**
- `app/api/users/route.ts` - GET all users

### FRONTEND PAGES

**Public Pages (No Login Required):**
- `app/page.tsx` - Home page (landing page)
- `app/register/page.tsx` - User registration form
- `app/login/page.tsx` - User login form

**Protected Pages (Require Login):**
- `app/dashboard/page.tsx` - User dashboard (shows announcements)
- `app/browse/page.tsx` - Browse all announcements
- `app/publish/page.tsx` - Create new announcement
- `app/messages/page.tsx` - Messaging interface
- `app/announcements/[id]/page.tsx` - View single announcement

**Admin Pages:**
- `app/admin/page.tsx` - Admin dashboard

**Layout & Error:**
- `app/layout.tsx` - Root layout component
- `app/globals.css` - Global styles
- `app/error.tsx` - Error boundary
- `app/not-found.tsx` - 404 page

### UTILITIES & COMPONENTS
- `components/auth-guard.tsx` - Protected page wrapper
- `components/ui/` - Reusable UI components (button, card, input, etc.)
- `lib/utils.ts` - Utility functions (cn for class names)
- `middleware.ts` - Global middleware

### CONFIGURATION
- `tsconfig.json` - TypeScript config
- `next.config.mjs` - Next.js config
- `package.json` - Dependencies

### DOCUMENTATION
- `COMPLETE_APP_GUIDE.md` - Full documentation
- `DATABASE_SCHEMA.sql` - SQL schema for real database
- `API_EXAMPLES.md` - API endpoint examples
- `QUICK_START.md` - Quick start guide
- `FILE_LOCATIONS_REFERENCE.md` - This file

---

## WHERE TO MAKE CHANGES

| Need to do... | Edit this file |
|---|---|
| Add database field (e.g., phone) | `lib/db.ts` |
| Add sample user | `lib/db-init.ts` |
| Create new API endpoint | Create `app/api/route-name/route.ts` |
| Add new page | Create `app/page-name/page.tsx` |
| Modify login flow | `app/api/auth/login/route.ts` |
| Change styling | `app/globals.css` |
| Add UI component | `components/ui/component-name.tsx` |
| Change types | `lib/types.ts` |
| Add authentication check | `components/auth-guard.tsx` |

---

## STEP-BY-STEP: ADD A NEW FIELD TO USERS

### Example: Add phone number to users

**1. Edit the User interface** (`lib/db.ts`)
\`\`\`typescript
interface User {
  id: string
  nom: string
  email: string
  password_hash: string
  role: "etudiant" | "admin"
  date_inscription: string
  phone?: string  // ← ADD THIS
  two_fa_enabled?: boolean
  two_fa_secret?: string
}
\`\`\`

**2. Update createUser method** (`lib/db.ts`)
\`\`\`typescript
createUser(user: Omit<User, "id">) {
  const id = Math.random().toString(36).substring(7)
  const newUser = { 
    ...user, 
    id,
    phone: user.phone  // ← ADD THIS
  }
  this.users.set(id, newUser)
  this.usersByEmail.set(user.email, id)
  return newUser
}
\`\`\`

**3. Add to sample data** (`lib/db-init.ts`)
\`\`\`typescript
const admin = db.createUser({
  nom: "Admin User",
  email: "admin@university.edu",
  password_hash: hashPassword("admin123"),
  role: "admin",
  date_inscription: new Date().toISOString(),
  phone: "555-0000"  // ← ADD THIS
})
\`\`\`

**4. Return in API responses** (`app/api/auth/register/route.ts`)
\`\`\`typescript
return NextResponse.json({
  token,
  user: {
    id: user.id,
    nom: user.nom,
    email: user.email,
    role: user.role,
    phone: user.phone  // ← ADD THIS
  }
})
\`\`\`

**5. Add to registration form** (`app/register/page.tsx`)
\`\`\`typescript
const [formData, setFormData] = useState({
  nom: "",
  email: "",
  password: "",
  passwordConfirm: "",
  phone: ""  // ← ADD THIS
})

// In form:
<input
  type="tel"
  name="phone"
  placeholder="Phone number"
  value={formData.phone}
  onChange={handleChange}
/>

// In submit:
body: JSON.stringify({
  nom: formData.nom,
  email: formData.email,
  password: formData.password,
  phone: formData.phone  // ← ADD THIS
})
\`\`\`

**Done!** Restart `npm run dev` and test.

---

## STEP-BY-STEP: ADD A NEW API ENDPOINT

### Example: Get statistics endpoint

**1. Create file** `app/api/stats/route.ts`
\`\`\`typescript
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const users = db.getAllUsers()
    const announcements = db.getAllAnnouncements()
    
    const stats = {
      totalUsers: users.length,
      totalOffers: announcements.filter(a => a.type === "offre").length,
      totalNeeds: announcements.filter(a => a.type === "demande").length,
    }
    
    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch stats" },
      { status: 500 }
    )
  }
}
\`\`\`

**2. Call from frontend**
\`\`\`typescript
const response = await fetch('/api/stats')
const stats = await response.json()

console.log(stats) // { totalUsers: 4, totalOffers: 3, totalNeeds: 3 }
\`\`\`

**Done!** Test with: `curl http://localhost:3000/api/stats`

---

## UNDERSTANDING THE FLOW

### Registration Flow
\`\`\`
User fills form (app/register/page.tsx)
    ↓
Submit to POST /api/auth/register
    ↓
Backend validates & creates user in db.ts
    ↓
Returns JWT token
    ↓
Frontend stores token in localStorage
    ↓
Redirect to /dashboard
\`\`\`

### Browsing Flow
\`\`\`
User visits /browse/page.tsx
    ↓
Page loads, calls GET /api/announcements
    ↓
Backend fetches from db.ts
    ↓
Returns JSON with user info enriched
    ↓
Frontend displays in table/cards
    ↓
User can search/filter/message
\`\`\`

### Messaging Flow
\`\`\`
User clicks "Message" button
    ↓
Navigate to /messages?recipient=[id]
    ↓
Page fetches GET /api/messages
    ↓
Backend returns messages from db.ts
    ↓
User types message
    ↓
Submit to POST /api/messages/send
    ↓
Backend creates message in db.ts
    ↓
Frontend fetches and shows new message
\`\`\`

---

## DEBUG BY CHECKING

| Error | Check |
|-------|-------|
| 404 on API | File path matches URL exactly |
| Data not saving | It's in-memory, clears on restart |
| Login fails | Email in demo accounts |
| Form doesn't submit | Check browser console for JavaScript errors |
| Styles broken | Browser cache (Ctrl+Shift+Delete) |
| Can't access page | Are you logged in? Check localStorage |

---

## FIND CODE QUICKLY

**Search for:**
- "ensureDataInitialized" - Initializes sample data
- "[v0]" - Debug logs in code
- "TODO" - Places to improve
- "FIXME" - Known issues
- "export async function" - API endpoints
- "use client" - Client components

---

## QUICK COMMAND REFERENCE

\`\`\`bash
# Run dev server
npm run dev

# Build for production  
npm run build

# Run production
npm run start

# Type check
npm run type-check
\`\`\`

---

## ENVIRONMENT VARIABLES

Currently uses defaults. To add more:

**Create `.env.local`:**
\`\`\`
DATABASE_URL=mysql://user:pass@localhost/unihelp
JWT_SECRET=your-secret-key
SMTP_USER=email@gmail.com
SMTP_PASSWORD=app-password
\`\`\`

**Use in code:**
\`\`\`typescript
const dbUrl = process.env.DATABASE_URL
const secret = process.env.JWT_SECRET
\`\`\`

---

## NEXT STEPS

1. ✅ App is running
2. Test with demo accounts
3. Add your own users to `lib/db-init.ts`
4. Modify database schema in `lib/db.ts`
5. Create new API endpoints
6. Add new pages
7. Deploy to Vercel
8. Connect to real database
9. Add features (payments, uploads, etc.)

---

**You have everything you need to build, modify, and deploy this app!**

Questions? Check `COMPLETE_APP_GUIDE.md` for detailed info.
