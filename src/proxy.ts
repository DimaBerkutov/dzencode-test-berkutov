import { NextResponse, type NextRequest } from 'next/server';

import { HOME_PAGE, LOGIN_PAGE } from '@/lib/routes';
import { createCookieOptions } from '@/lib/server/cookies';
import { SESSION_COOKIE, verifyToken } from '@/lib/server/jwt';
import { RETURN_PATH_COOKIE, RETURN_PATH_DURATION } from '@/lib/server/returnPath';

const PUBLIC_API = ['/api/auth/login', '/api/auth/logout'];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isAuthenticated = (await verifyToken(request.cookies.get(SESSION_COOKIE)?.value)) !== null;

  if (pathname.startsWith('/api/')) {
    if (isAuthenticated || PUBLIC_API.includes(pathname)) return NextResponse.next();
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  if (pathname === LOGIN_PAGE) {
    return isAuthenticated ? NextResponse.redirect(new URL(HOME_PAGE, request.url)) : NextResponse.next();
  }

  if (isAuthenticated) return NextResponse.next();

  const response = NextResponse.redirect(new URL(LOGIN_PAGE, request.url));
  response.cookies.set(RETURN_PATH_COOKIE, `${pathname}${search}`, createCookieOptions(RETURN_PATH_DURATION));

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|images/|icon.svg).*)'],
};
