import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (!body.email || !body.password) {
    return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  }
  return NextResponse.json({ ok: true, user: { email: body.email }, token: "mock-token-" + Date.now() });
}