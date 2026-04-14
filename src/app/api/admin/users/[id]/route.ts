import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const { id } = await params;
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (user.role && user.role !== 'user') {
      return NextResponse.json({ error: 'Use admin management for admin accounts' }, { status: 403 });
    }

    await user.deleteOne();
    return NextResponse.json({ message: 'User removed' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    requireSession(request, ['admin', 'super-admin']);
    await dbConnect();
    const { id } = await params;
    const payload = await request.json();
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (user.role && user.role !== 'user') {
      return NextResponse.json({ error: 'Use admin management for admin accounts' }, { status: 403 });
    }

    if (!user.role) {
      user.role = 'user';
    }

    user.name = payload.name ?? user.name;
    user.phone = payload.phone ?? user.phone;
    user.address = payload.address ?? user.address;
    if (typeof payload.isVerified === 'boolean') {
      user.isVerified = payload.isVerified;
    }

    await user.save();

    return NextResponse.json({
      message: 'User updated',
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        address: user.address,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        role: user.role,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
