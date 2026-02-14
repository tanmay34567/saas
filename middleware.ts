import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Check for auth token in cookies or headers
    // In real implementation, you would check cookies
    // For now, we'll skip middleware protection as we're using client-side localStorage

    // Protect dashboard routes
    const isAppRoute = request.nextUrl.pathname.startsWith('/dashboard') ||
        request.nextUrl.pathname.startsWith('/users') ||
        request.nextUrl.pathname.startsWith('/settings');

    // Since we're using localStorage for auth, the protection happens in the layout component
    // This middleware is here for future enhancement with proper cookie-based auth

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/users/:path*',
        '/settings/:path*',
    ],
};
