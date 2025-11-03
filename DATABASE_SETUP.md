# Database Setup Guide for UniHelp

## Prerequisites

- Node.js installed
- Neon PostgreSQL database connected (NEON_NEON_DATABASE_URL env var set)
- Prisma installed (`npm install -D prisma`)

## Step 1: Initialize Prisma

\`\`\`bash
# If not already done, initialize Prisma
npx prisma init
\`\`\`

## Step 2: Create Database Tables

You have two options:

### Option A: Using Prisma Migrate (RECOMMENDED)

This is the easiest method. Prisma will automatically create tables based on your schema.

\`\`\`bash
# Generate and run migration
npx prisma migrate dev --name init
\`\`\`

This command will:
- Create the migration file
- Run it against your database
- Generate the Prisma client

### Option B: Using SQL Script Directly

If you prefer to run SQL directly in your Neon dashboard:

1. Go to your Neon dashboard (https://console.neon.tech)
2. Open the SQL editor for your database
3. Copy the entire content from `scripts/01-create-students-table.sql`
4. Paste and execute in the editor

Then regenerate Prisma client:
\`\`\`bash
npx prisma generate
\`\`\`

## Step 3: Verify Tables Were Created

\`\`\`bash
# View your database
npx prisma studio
\`\`\`

This opens a UI where you can see all tables and data.

Or check via Neon dashboard by going to Tables section.

## Step 4: Start the App

\`\`\`bash
npm run dev
\`\`\`

Then test registration at: http://localhost:3000/register

## Step 5: Test Registration

1. Fill in the registration form with:
   - Last Name: Your last name
   - First Name: Your first name
   - CNE: A unique student number (e.g., F12345678)
   - CNI: A unique national ID (e.g., AB123456)
   - Field of Study: Your major (e.g., Computer Science)
   - Address: Your address
   - Email: your.email@university.edu
   - Password: At least 6 characters

2. Click "Create Account"

3. You should be redirected to the dashboard if successful

## Troubleshooting

### Error: "Database connection error"

**Solution:**
1. Check your NEON_DATABASE_URL environment variable
   - Go to Vars section in v0 sidebar
   - Verify NEON_DATABASE_URL is set
2. Test connection:
   \`\`\`bash
   npx prisma db execute --stdin < /dev/null
   \`\`\`
3. Restart the dev server: `npm run dev`

### Error: "relation 'students' does not exist"

**Solution:**
- Tables haven't been created yet
- Run migrations: `npx prisma migrate dev --name init`

### Error: "Prisma client not generated"

**Solution:**
\`\`\`bash
npx prisma generate
\`\`\`

### Error: "Invalid input syntax for UUID"

**Solution:**
- Make sure you're using PostgreSQL compatible syntax
- Regenerate client: `npx prisma generate`

### Duplicate key error on CNE or CNI

**Solution:**
- Use unique values for CNE and CNI
- Each student needs a unique student number and national ID

## Database Schema

### Students Table
- **cne** (PK): Student number (e.g., F12345678)
- **nom**: Last name
- **prenom**: First name
- **email**: University email (unique)
- **cni**: National ID (unique)
- **filiere**: Field of study
- **adresse**: Residential address
- **password_hash**: Hashed password
- **date_inscription**: Registration date
- **two_fa_enabled**: 2FA status (optional)
- **role**: User role (default: 'etudiant')
- **status**: Account status (default: 'active')

### Announcements Table
- **id**: Auto-generated UUID
- **cne**: Reference to student
- **titre**: Announcement title
- **description**: Full description
- **type**: 'offre' or 'demande'
- **category**: Category (e.g., Tutoring, Housing)
- **date_pub**: Publication date
- **status**: Active/inactive

### Messages Table
- **id**: Auto-generated UUID
- **sender_cne**: Sender's CNE
- **receiver_cne**: Receiver's CNE
- **contenu**: Message content
- **date_envoi**: Send timestamp
- **read**: Read status

## Next Steps After Setup

1. Test login with the account you created
2. Browse announcements at `/browse`
3. Create announcements at `/publish`
4. Send messages to other students
5. Admin can access `/admin` for moderation

## Need Help?

- Check the browser console for detailed error messages
- Check server logs in terminal where you ran `npm run dev`
- All errors are logged with [v0] prefix for debugging
