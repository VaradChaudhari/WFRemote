import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import { ensureSuperAdminAccount, requireSession } from '@/lib/auth';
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

function sanitizeBase(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
}

export async function GET(request: NextRequest) {
  try {
    requireSession(request, ['super-admin']);
    await dbConnect();
    await ensureSuperAdminAccount();

    // Ensure persisted usernames for all admin accounts (backfill once).
    // This prevents the UI from "losing" username after refresh if older records were missing it.
    const adminsNeedingUsername = await User.find(
      {
        role: { $in: ['admin', 'super-admin'] },
        $or: [{ username: { $exists: false } }, { username: null }, { username: '' }],
      },
      'email name role username'
    ).lean();

    for (const admin of adminsNeedingUsername) {
      const role = String(admin.role ?? '');
      const desired =
        role === 'super-admin'
          ? 'varad@admin'
          : `${sanitizeBase(String(admin.name ?? '').trim() || String(admin.email ?? '').split('@')[0] || 'admin')}@admin`;

      if (!desired || !desired.endsWith('@admin')) {
        continue;
      }

      // Avoid collisions; if taken, skip (super admin is handled separately).
      const existing = await User.findOne({ username: desired }, '_id').lean();
      if (existing && String(existing._id) !== String(admin._id)) {
        continue;
      }

      await User.updateOne({ _id: admin._id }, { $set: { username: desired } });
    }

    const admins = await User.find(
      { role: { $in: ['admin', 'super-admin'] } },
      '-password -otp -otpExpires -otpPurpose'
    )
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      admins: admins.map((admin) => sanitizeAdmin(admin)),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: NextRequest) {
  try {
    requireSession(request, ['super-admin']);
    await dbConnect();
    await ensureSuperAdminAccount();

    const { email, username, name, password } = await request.json();
    const normalizedEmail = email?.trim().toLowerCase();
    const normalizedUsername = username?.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Admin password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    if (normalizedEmail === 'varad@admin') {
      return NextResponse.json(
        { error: 'The super admin account is managed separately' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json({ error: 'Admin already exists with this email' }, { status: 400 });
    }

    const baseName =
      (normalizedUsername && normalizedUsername.replace(/@admin$/, '')) ||
      (name?.trim() ? name.trim().toLowerCase() : '') ||
      ((normalizedEmail.split('@')[0] ?? '').trim().toLowerCase());
    const computedUsername = baseName ? `${baseName}@admin` : undefined;
    const finalUsername = normalizedUsername || computedUsername;
    if (!finalUsername || !finalUsername.endsWith('@admin')) {
      return NextResponse.json(
        { error: 'Admin username must end with @admin' },
        { status: 400 }
      );
    }
    if (finalUsername === 'varad@admin') {
      return NextResponse.json(
        { error: 'The super admin username is reserved' },
        { status: 400 }
      );
    }
    const usernameInUse = await User.findOne({ username: finalUsername });
    if (usernameInUse) {
      return NextResponse.json({ error: 'Admin username is already in use' }, { status: 400 });
    }

    const admin = await User.create({
      email: normalizedEmail,
      username: finalUsername,
      name: name?.trim() || 'Admin',
      password: await bcrypt.hash(password, 12),
      role: 'admin',
      isVerified: true,
      adminPasswordPreview: password,
    });

    return NextResponse.json({
      message: 'Admin created successfully',
      admin: sanitizeAdmin(admin),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    const status = message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
