import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value
    const { pathname } = request.nextUrl

    // Protected routes pattern
    const isPublicPath = pathname === '/' || pathname === '/login' || pathname === '/register' || pathname.startsWith('/features')

    // If the user is NOT logged in and tries to access a non-public path, redirect to login
    if (!token && !isPublicPath) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    // If the user IS logged in and hits login/register, we don't necessarily need to force them to root
    // especially if they are trying to switch accounts or similar.
    // For now, let's allow it or redirect to their dashboard if we knew it.
    // Since we don't have user state in middleware easily, we'll just allow it to avoid the "home page jump"

    return NextResponse.next()
}

// See "Matching Paths" below to learn more
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
}
