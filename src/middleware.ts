import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decrypt } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const authHeader = request.headers.get('Authorization');
  const token = authHeader?.split(' ')[1];

  const isProtected = path.startsWith('/api/orders') || path.startsWith('/api/vendor/add') || (path.startsWith('/api/products') && request.method === 'POST');

  if (isProtected) {
    if (!token) {
      return new NextResponse(JSON.stringify({ message: 'Authentication required.' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }

    const payload = await decrypt(token);

    if (!payload) {
      return new NextResponse(JSON.stringify({ message: 'Invalid token.' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }

    const isAdminRoute = path.startsWith('/api/vendor/add') || (path.startsWith('/api/products') && request.method === 'POST');
    if (isAdminRoute && !payload.isAdmin) {
      return new NextResponse(JSON.stringify({ message: 'Admin access required.' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
    }

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', payload.id.toString());
    requestHeaders.set('x-user-is-admin', payload.isAdmin.toString());

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
