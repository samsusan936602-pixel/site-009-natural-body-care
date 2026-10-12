import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import * as auth from './auth.cjs';
export const cookieName = 'jv_session';
export function validOrigin(request: Request) {
  const origin = request.headers.get('origin');
  return origin === 'https://johnvarelix.com' || (process.env.NODE_ENV !== 'production' && origin === new URL(request.url).origin);
}
export async function authenticate(request: Request, action: 'login' | 'register') {
  if (!validOrigin(request)) return NextResponse.json({ error: 'Request origin not allowed.' }, { status: 403 });
  const ip = request.headers.get('x-real-ip') || 'local';
  if (!auth.allowAttempt(ip)) return NextResponse.json({ error: 'Too many attempts. Please try again in 15 minutes.' }, { status: 429 });
  const raw = await request.text();
  if (raw.length > 4096) return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
  let body;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  const { email, password, name = '' } = body || {};
  if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || typeof password !== 'string' || password.length < 12 || password.length > 128 || typeof name !== 'string' || name.length > 100) {
    return NextResponse.json({ error: 'Enter a valid email and a password of 12–128 characters. Name must be at most 100 characters.' }, { status: 400 });
  }
  try {
    const user = action === 'register' ? await auth.register(email, password, name) : await auth.login(email, password);
    if (!user) return NextResponse.json({ error: 'Email or password is incorrect.' }, { status: 401 });
    auth.revokeSession((await cookies()).get(cookieName)?.value);
    const token = auth.createSession(user.id);
    const response = NextResponse.json({ ok: true, user }, { headers: { 'Cache-Control': 'no-store' } });
    response.cookies.set(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 7 * 86400 });
    return response;
  } catch (error) {
    if (error instanceof Error && error.message.includes('UNIQUE constraint')) return NextResponse.json({ error: 'Unable to create this account. Try signing in or contact support.' }, { status: 409 });
    console.error('Authentication operation failed');
    return NextResponse.json({ error: 'Account service temporarily unavailable.' }, { status: 503 });
  }
}
