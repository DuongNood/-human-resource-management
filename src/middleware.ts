import { type NextFetchEvent, NextResponse } from 'next/server';
import { type NextRequestWithAuth, withAuth } from 'next-auth/middleware';

import { createRouteMatcher } from './utils/routeMatcher';

// Chỉ bảo vệ /admin và /admin/xxx, KHÔNG bảo vệ /adminLogin
const isAdminRoute = createRouteMatcher(['/admin', '/admin/(.*)']);
// Chỉ bảo vệ /employee và /employee/xxx, KHÔNG bảo vệ /employeeLogin
const isEmployeeRoute = createRouteMatcher(['/employee', '/employee/(.*)']);
const isProtectedRoute = createRouteMatcher([
  '/admin',
  '/admin/(.*)',
  '/employee',
  '/employee/(.*)',
]);

const authMiddleware = withAuth(
  function onSuccess(req: NextRequestWithAuth) {
    if (!isProtectedRoute(req)) return NextResponse.next();

    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Check role-based access
    if (isAdminRoute(req) && token?.role !== 'admin') {
      const signInUrl = new URL('/signin', req.url);
      signInUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(signInUrl);
    }

    if (isEmployeeRoute(req) && token?.role !== 'employee') {
      const signInUrl = new URL('/signin', req.url);
      signInUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(signInUrl);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: async ({ token }) => !!token?.id,
    },
    pages: {
      signIn: '/signin',
    },
  }
);

export default function middleware(request: NextRequestWithAuth, event: NextFetchEvent) {
  if (isProtectedRoute(request)) return authMiddleware(request, event);
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next|api|trpc).*)', '/'],
};
