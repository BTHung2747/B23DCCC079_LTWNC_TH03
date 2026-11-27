import { NextResponse } from 'next/server';
import { auth } from '@/xac-thuc';

export default auth((request) => {
  if (!request.auth) {
    const url = new URL('/login', request.nextUrl.origin);
    url.searchParams.set('callbackUrl', request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  if (request.nextUrl.pathname.startsWith('/admin') && request.auth.user.role !== 'admin') {
    return NextResponse.redirect(new URL('/forbidden', request.nextUrl.origin));
  }
  return NextResponse.next();
});

export const config = { matcher: ['/my-posts/:path*', '/admin/:path*'] };
