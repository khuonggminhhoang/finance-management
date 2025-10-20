import { NextRequest, NextResponse } from 'next/server';

export default function middleware(request: NextRequest) {
  const protectedRoutes = [
    '/auth/login',
    '/auth/register',
    '/auth/forgot-password',
    '/auth/reset-password',
  ];
  const refreshToken = request.cookies.get('refreshToken')?.value ?? '';
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith('/_next/') || pathname.startsWith('/static/')) {
    return NextResponse.next();
  }

  if (refreshToken && protectedRoutes.includes(pathname) && pathname !== '/') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (
    !refreshToken &&
    !protectedRoutes.includes(pathname) &&
    pathname !== '/auth/login'
  ) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  return NextResponse.next();
}

// export const config = {
//   matcher: ['/', '/auth/:path*'],
// };
