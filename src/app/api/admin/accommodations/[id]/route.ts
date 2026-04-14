import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import Accommodation from '@/models/Accommodation';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const { id } = await params;
    const payload = await request.json();
    const accommodation = await Accommodation.findByIdAndUpdate(id, payload, {
      new: true,
    });
    return NextResponse.json({ message: 'Accommodation updated', accommodation });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const { id } = await params;
    await Accommodation.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Accommodation removed' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
