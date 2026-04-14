import { NextResponse } from 'next/server';
import { getSessionFromCookieStore } from '@/lib/auth';

export async function GET() {
  const session = await getSessionFromCookieStore();

  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({ user: session });
}
