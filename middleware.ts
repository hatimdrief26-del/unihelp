import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  // Add any global middleware logic here
  // In production, you would:
  // 1. Verify JWT tokens
  // 2. Refresh expired tokens
  // 3. Set user info in request headers
  // 4. Handle CORS for API routes

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
