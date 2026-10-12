import { authenticate } from '@/lib/server/auth-http';
export const runtime = 'nodejs';
export async function POST(request: Request) { return authenticate(request, 'register'); }
