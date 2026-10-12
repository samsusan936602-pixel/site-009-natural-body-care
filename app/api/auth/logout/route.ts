import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { revokeSession } from '@/lib/server/auth.cjs';
import { cookieName, validOrigin } from '@/lib/server/auth-http';
export async function POST(request: Request) {
  if (!validOrigin(request)) return NextResponse.json({ error: 'Request origin not allowed.' }, { status: 403 });
  revokeSession((await cookies()).get(cookieName)?.value);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookieName, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 });
  return response;
}
