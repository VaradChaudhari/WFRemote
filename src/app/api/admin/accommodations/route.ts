import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import Accommodation from '@/models/Accommodation';

export async function GET(request: NextRequest) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const accommodations = await Accommodation.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ accommodations });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: NextRequest) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const payload = await request.json();
    const accommodation = await Accommodation.create(payload);
    return NextResponse.json({ message: 'Accommodation created', accommodation });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
