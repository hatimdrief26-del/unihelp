# UniHelp - University Marketplace

A modern, full-featured marketplace platform for university students to share needs and offers, fostering community solidarity and mutual aid.

## Features

- **User Authentication**: Secure signup and login with password hashing
- **Two-Factor Authentication**: Optional 2FA for enhanced security
- **Browse Listings**: Search and filter offers and needs by category
- **Post Announcements**: Create and manage announcements for offers or needs
- **Direct Messaging**: Chat with other students to negotiate arrangements
- **Admin Dashboard**: Manage users and monitor platform activity
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18+ or compatible runtime
- Modern web browser

### Installation

1. Clone or download the project
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Accounts

### Student Account
- Email: `alice@university.edu`
- Password: `student123`

### Admin Account
- Email: `admin@university.edu`
- Password: `admin123`

## Default Sample Data

The app comes pre-populated with sample users and announcements to demonstrate functionality.

## Architecture

- **Frontend**: Next.js 16 with React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js Route Handlers and Server Actions
- **Database**: In-memory (uses JavaScript Map for demo; swap for real DB in production)
- **Authentication**: Custom JWT implementation with optional 2FA
- **Styling**: Tailwind CSS with semantic design tokens

## Security Features

- Password hashing with SHA-256
- JWT-based authentication with token expiration
- Optional two-factor authentication
- Input validation on both client and server
- Protected routes with authentication guard components

## Project Structure

\`\`\`
app/
├── page.tsx                 # Homepage
├── login/                   # Login page
├── register/                # Registration page
├── dashboard/               # User dashboard
├── browse/                  # Browse listings
├── publish/                 # Post announcements
├── messages/                # Messaging interface
├── admin/                   # Admin dashboard
├── api/                     # API routes
│   ├── auth/               # Authentication endpoints
│   ├── announcements/      # Announcement endpoints
│   ├── messages/           # Messaging endpoints
│   └── users/              # User endpoints
├── globals.css              # Global styles & design tokens
└── layout.tsx               # Root layout

lib/
├── db.ts                    # In-memory database
├── auth.ts                  # Authentication utilities
├── types.ts                 # TypeScript definitions
└── sample-data.ts          # Sample data initialization

components/
├── auth-guard.tsx           # Protected route component
└── ui/                      # shadcn/ui components
\`\`\`

## Future Enhancements

- Real database integration (PostgreSQL/MySQL)
- Email notifications
- Real-time messaging with WebSockets
- User ratings and reviews
- Advanced search and filtering
- Payment integration for services
- Mobile app
- API documentation
- Comprehensive testing suite

## Development

To modify the design, edit `app/globals.css` to adjust the color scheme and typography tokens.

To add new features, follow the existing patterns for API routes and client components.

## Deployment

1. Install the shadcn CLI or download the ZIP
2. Push to GitHub or deploy directly to Vercel
3. For production: Replace the in-memory database with a real database (PostgreSQL, MySQL, etc.)
4. Set up environment variables for secrets and configuration
5. Enable HTTPS and configure CORS policies

## License

This project is built with v0 by Vercel.
