import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSession } from '@/lib/server/auth.cjs';
import { cookieName } from '@/lib/server/auth-http';
export const dynamic = 'force-dynamic';
export async function GET() {
  const user = getSession((await cookies()).get(cookieName)?.value);
  return NextResponse.json({ user }, { headers: { 'Cache-Control': 'no-store' } });
}
