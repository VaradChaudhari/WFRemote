import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';

export async function GET(request: NextRequest) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const users = await User.find(
      { $or: [{ role: 'user' }, { role: { $exists: false } }] },
      '-password -otp -otpExpires -adminPasswordPreview'
    )
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ users });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
