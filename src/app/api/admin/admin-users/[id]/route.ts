import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import { ADMIN_EMAIL, requireSession } from '@/lib/auth';
import User from '@/models/User';

function sanitizeAdmin(admin: {
  _id: unknown;
  email: string;
  username?: string;
  name?: string;
  role?: string;
  isVerified?: boolean;
  createdAt?: Date;
  adminPasswordPreview?: string;
}) {
  return {
    _id: String(admin._id),
    email: admin.email,
    username: admin.username,
    name: admin.name,
    role: admin.role,
    isVerified: admin.isVerified,
    createdAt: admin.createdAt,
    adminPasswordPreview: admin.adminPasswordPreview,
  };
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = requireSession(request, ['super-admin']);
    await dbConnect();

    const { id } = await params;
    const { email, username, name, password, isVerified } = await request.json();
    const admin = await User.findById(id);

    if (!admin) {
      return NextResponse.json({ error: 'Admin not found' }, { status: 404 });
    }

    if (admin.role !== 'admin' && admin.role !== 'super-admin') {
      return NextResponse.json({ error: 'This account is not an admin' }, { status: 400 });
    }

    const normalizedEmail = email?.trim().toLowerCase();
    if (normalizedEmail) {
      if (admin.role === 'super-admin' && normalizedEmail !== ADMIN_EMAIL) {
        return NextResponse.json(
          { error: 'The super admin email must remain varad@admin' },
          { status: 400 }
        );
      }

      const emailInUse = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: admin._id },
      });

      if (emailInUse) {
        return NextResponse.json({ error: 'Email is already in use' }, { status: 400 });
      }

      admin.email = normalizedEmail;
    }

    const normalizedUsername = username?.trim().toLowerCase();
    if (username !== undefined) {
      if (!normalizedUsername) {
        return NextResponse.json({ error: 'Admin username is required' }, { status: 400 });
      }
      if (!normalizedUsername.endsWith('@admin')) {
        return NextResponse.json(
          { error: 'Admin username must end with @admin' },
          { status: 400 }
        );
      }
      if (admin.role === 'super-admin' && normalizedUsername !== ADMIN_EMAIL) {
        return NextResponse.json(
          { error: 'The super admin username must remain varad@admin' },
          { status: 400 }
        );
      }
      if (admin.role !== 'super-admin' && normalizedUsername === ADMIN_EMAIL) {
        return NextResponse.json(
          { error: 'The super admin username is reserved' },
          { status: 400 }
        );
      }

      const usernameInUse = await User.findOne({
        username: normalizedUsername,
        _id: { $ne: admin._id },
      });
      if (usernameInUse) {
        return NextResponse.json({ error: 'Username is already in use' }, { status: 400 });
      }
      admin.username = normalizedUsername;
    }

    if (name !== undefined) {
      admin.name = name?.trim() || admin.name;
    }

    if (typeof isVerified === 'boolean') {
      admin.isVerified = isVerified;
    }

    if (password) {
      if (password.length < 8) {
        return NextResponse.json(
          { error: 'Admin password must be at least 8 characters long' },
          { status: 400 }
        );
      }

      admin.password = await bcrypt.hash(password, 12);
      admin.adminPasswordPreview = password;
    }

    if (admin.role === 'super-admin' && session.userId !== String(admin._id)) {
      return NextResponse.json(
        { error: 'Only the super admin account owner can edit this account' },
        { status: 403 }
      );
    }

    await admin.save();

    return NextResponse.json({
      message: 'Admin updated successfully',
      admin: sanitizeAdmin(admin),
    });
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
    const session = requireSession(request, ['super-admin']);
    await dbConnect();

    const { id } = await params;
    const admin = await User.findById(id);

    if (!admin) {
      return NextResponse.json({ error: 'Admin not found' }, { status: 404 });
    }

    if (admin.role === 'super-admin') {
      return NextResponse.json(
        { error: 'The super admin account cannot be deleted' },
        { status: 403 }
      );
    }

    if (admin.role !== 'admin') {
      return NextResponse.json({ error: 'This account is not an admin' }, { status: 400 });
    }

    if (session.userId === String(admin._id)) {
      return NextResponse.json({ error: 'You cannot delete your own account' }, { status: 400 });
    }

    await admin.deleteOne();
    return NextResponse.json({ message: 'Admin removed successfully' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
