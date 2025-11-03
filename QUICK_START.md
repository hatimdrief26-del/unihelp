# UniHelp - Quick Start Guide

## Start the App (30 seconds)

\`\`\`bash
npm run dev
\`\`\`

Then open: http://localhost:3000

---

## Demo Accounts

**Admin:**
- Email: `admin@university.edu`
- Password: `admin123`

**Students:**
- Email: `alice@university.edu` | Password: `student123`
- Email: `bob@university.edu` | Password: `student123`
- Email: `carol@university.edu` | Password: `student123`

---

## Complete File Structure

\`\`\`
unihelp-app/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts          ← Register API
│   │   │   ├── login/route.ts             ← Login API
│   │   │   └── verify-2fa/route.ts        ← 2FA API
│   │   ├── announcements/
│   │   │   ├── route.ts                   ← Get all announcements
│   │   │   ├── create/route.ts            ← Create announcement
│   │   │   ├── my-announcements/route.ts  ← User's announcements
│   │   │   └── [id]/delete/route.ts       ← Delete announcement
│   │   ├── messages/
│   │   │   ├── route.ts                   ← Get messages
│   │   │   └── send/route.ts              ← Send message
│   │   └── users/route.ts                 ← Get all users
│   ├── admin/page.tsx                     ← Admin dashboard
│   ├── announcements/[id]/page.tsx        ← View announcement
│   ├── browse/page.tsx                    ← Browse listings
│   ├── dashboard/page.tsx                 ← User dashboard
│   ├── login/page.tsx                     ← Login page
│   ├── messages/page.tsx                  ← Messaging
│   ├── publish/page.tsx                   ← Create announcement
│   ├── register/page.tsx                  ← Register page
│   ├── page.tsx                           ← Home page
│   ├── layout.tsx                         ← Root layout
│   └── globals.css                        ← Global styles
├── lib/
│   ├── db.ts                              ← DATABASE (MODIFY HERE)
│   ├── auth.ts                            ← Auth utilities
│   ├── types.ts                           ← TypeScript types
│   ├── db-init.ts                         ← Initialize sample data
│   └── sample-data.ts                     ← Demo data
├── components/
│   ├── auth-guard.tsx                     ← Protected component
│   └── ui/                                ← UI components
├── middleware.ts                          ← Global middleware
├── COMPLETE_APP_GUIDE.md                  ← Full documentation
├── DATABASE_SCHEMA.sql                    ← SQL schema
└── API_EXAMPLES.md                        ← API reference

\`\`\`

---

## What Each Part Does

### Database (`lib/db.ts`)
- **Stores**: Users, Announcements, Messages
- **In-Memory**: Data clears on restart (for demo only)
- **To Modify**: Edit the interface and methods

Example: Add email verification field
\`\`\`typescript
interface User {
  // ... existing ...
  email_verified: boolean  // ← ADD THIS
}
\`\`\`

### Backend APIs (`app/api/**`)
- **Authentication**: Register, login, 2FA
- **Announcements**: Create, read, delete
- **Messages**: Send, retrieve
- **All return JSON**

### Frontend Pages (`app/**`)
- **Public**: Home, login, register
- **Protected**: Dashboard, browse, publish, messages
- **Admin**: Admin dashboard

---

## Key Operations

### 1. Add a New User Field

**Step 1:** Edit `lib/db.ts`
\`\`\`typescript
interface User {
  // ... existing fields ...
  phone: string  // ← ADD HERE
}
\`\`\`

**Step 2:** Update sample data in `lib/db-init.ts`
\`\`\`typescript
const admin = db.createUser({
  // ... existing ...
  phone: "555-1234"  // ← ADD HERE
})
\`\`\`

**Step 3:** Update any APIs that use User
\`\`\`typescript
// In API routes
return NextResponse.json({
  user: {
    // ... existing fields ...
    phone: user.phone  // ← ADD HERE
  }
})
\`\`\`

### 2. Add a New Announcement Field

**Step 1:** Edit `lib/db.ts`
\`\`\`typescript
interface Announcement {
  // ... existing fields ...
  price?: number  // ← ADD HERE
}
\`\`\`

**Step 2:** Update API in `app/api/announcements/create/route.ts`
\`\`\`typescript
const announcement = db.createAnnouncement({
  // ... existing fields ...
  price: parseFloat(req.price)  // ← ADD HERE
})
\`\`\`

**Step 3:** Update frontend form in `app/publish/page.tsx`
\`\`\`typescript
const [formData, setFormData] = useState({
  // ... existing ...
  price: ""  // ← ADD HERE
})

// In form:
<input name="price" placeholder="Price" ... />
\`\`\`

### 3. Add a New API Endpoint

**Step 1:** Create file `app/api/your-route/route.ts`
\`\`\`typescript
import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    const data = db.getAllAnnouncements()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { message: "Error" },
      { status: 500 }
    )
  }
}
\`\`\`

**Step 2:** Call from frontend
\`\`\`typescript
const response = await fetch('/api/your-route')
const data = await response.json()
\`\`\`

---

## Debug Checklist

| Issue | Fix |
|-------|-----|
| API returns 404 | Check file path matches route |
| Data not persisting | It's in-memory, use MySQL to persist |
| Login not working | Check email exists in demo accounts |
| Page shows blank | Check browser console for errors |
| API errors | Check terminal for server logs |
| Styles not loading | Clear browser cache (Ctrl+Shift+Delete) |

---

## Common Commands

\`\`\`bash
# Start development
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Check for TypeScript errors
npm run type-check

# Format code
npm run format
\`\`\`

---

## Production Checklist

Before deploying:

- [ ] Switch to real database (MySQL/PostgreSQL)
- [ ] Add environment variables
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add authentication middleware
- [ ] Remove demo accounts
- [ ] Add input validation
- [ ] Add error logging
- [ ] Add monitoring
- [ ] Test all flows

---

## File Locations at a Glance

| What | Where |
|-----|-------|
| Database | `lib/db.ts` |
| Add users | `lib/db-init.ts` |
| Authentication | `app/api/auth/` |
| Announcements | `app/api/announcements/` |
| Messages | `app/api/messages/` |
| Login page | `app/login/page.tsx` |
| Dashboard | `app/dashboard/page.tsx` |
| Browse listings | `app/browse/page.tsx` |
| Post announcement | `app/publish/page.tsx` |
| Messaging | `app/messages/page.tsx` |
| Types | `lib/types.ts` |
| Styles | `app/globals.css` |

---

## Next: Connecting to Real Database

Currently uses in-memory database. To add persistence:

1. **Create MySQL database**:
   \`\`\`sql
   CREATE DATABASE unihelp;
   \`\`\`

2. **Update `lib/db.ts`** with mysql2/promise client

3. **Add `.env.local`**:
   \`\`\`
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=password
   DB_NAME=unihelp
   \`\`\`

4. **That's it!** APIs stay the same

---

## Support

- Read: `COMPLETE_APP_GUIDE.md` (full documentation)
- See: `API_EXAMPLES.md` (API reference)
- Check: `DATABASE_SCHEMA.sql` (database design)

---

**You now have a complete, working university marketplace!**
Start by running `npm run dev` 🚀
