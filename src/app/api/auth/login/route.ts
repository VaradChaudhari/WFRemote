import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import {
  ADMIN_EMAIL,
  createSessionToken,
  ensureSuperAdminAccount,
  setAuthCookie,
  toSessionPayload,
  toSessionUser,
} from '@/lib/auth';
import User from '@/models/User';
import { getDisplayName } from '@/lib/display-name';

function deriveRoleFromEmail(email: string): 'user' | 'admin' | 'super-admin' {
  if (email === ADMIN_EMAIL) return 'super-admin';
  if (email.endsWith('@admin')) return 'admin';
  return 'user';
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function sanitizeLocalPart(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
}

export async function POST(request: NextRequest) {
  try {
    const { email, identifier, password } = await request.json();
    const rawIdentifier = (identifier ?? email ?? '').trim();
    const normalizedIdentifier = rawIdentifier.toLowerCase();

    if (!normalizedIdentifier || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    await dbConnect();
    await ensureSuperAdminAccount();

    const isAdminUsernameLogin = normalizedIdentifier.endsWith('@admin');
    let user = isAdminUsernameLogin
      ? await User.findOne({ username: normalizedIdentifier })
      : await User.findOne({ email: normalizedIdentifier });

    // Backwards compatibility: older admin accounts may not have `username` set yet.
    // If a username-style login was provided, attempt to find an admin by matching the email local-part OR admin name.
    // If we find exactly one matching admin, we bind the username to that account.
    if (!user && isAdminUsernameLogin) {
      const localPart = (normalizedIdentifier.split('@')[0] ?? '').trim();
      if (localPart) {
        const safeLocalPart = sanitizeLocalPart(localPart);
        const candidates = await User.find(
          {
            role: { $in: ['admin', 'super-admin'] },
            $or: [
              { email: { $regex: new RegExp(`^${escapeRegex(localPart)}@`, 'i') } },
              safeLocalPart
                ? { name: { $regex: new RegExp(`^${escapeRegex(safeLocalPart)}\\b`, 'i') } }
                : { name: { $exists: false } },
            ],
          },
          '_id email role username adminPasswordPreview name isVerified password phone address photo bio'
        )
          .limit(3)
          .lean();

        if (candidates.length === 1) {
          const candidate = candidates[0];
          // Re-load as a document so we can persist the username binding.
          user = await User.findById(candidate._id);
          if (user && !user.username) {
            user.username = normalizedIdentifier;
            await user.save();
          }
        }
      }
    }

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 400 });
    }

    const isAdminManagedAccount = Boolean(user.adminPasswordPreview);

    // Regular users must be verified before allowing login.
    // Admin/super-admin accounts are managed separately and may bypass email OTP verification.
    if (!isAdminManagedAccount && user.role === 'user' && !user.isVerified) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 400 });
    }

    // Enforce role assignment rules before issuing token.
    // This prevents stale/old DB values (or missing role) from causing the UI to treat admins as users.
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 400 });
    }

    // After successful auth, enforce role rules and persist them.
    // - Super admin role is tied to the configured email.
    // - Existing admin roles created by the super-admin panel must be preserved (do NOT downgrade by email).
    // - Users can still become admin automatically if their email matches the admin suffix.
    const derivedRole = deriveRoleFromEmail(normalizedIdentifier);
    const effectiveRole =
      derivedRole === 'super-admin'
        ? 'super-admin'
        : user.role === 'admin' || user.role === 'super-admin'
          ? user.role
          : isAdminManagedAccount
            ? 'admin'
            : derivedRole;

    if (user.role !== effectiveRole) {
      user.role = effectiveRole;
    }

    // Backfill missing username for existing admin accounts so they can log in via `<id>@admin`.
    if (effectiveRole === 'super-admin') {
      if (user.username !== ADMIN_EMAIL) {
        user.username = ADMIN_EMAIL;
      }
    } else if (effectiveRole === 'admin') {
      if (!user.username) {
        const localPart = (user.email?.split('@')[0] ?? '').trim().toLowerCase();
        if (localPart) {
          user.username = `${localPart}@admin`;
        }
      }
    }

    if (!user.name && effectiveRole !== 'user') {
      user.name = getDisplayName({ email: user.email, role: effectiveRole });
    }

    if (effectiveRole !== 'user' && !user.isVerified) {
      user.isVerified = true;
    }
    await user.save();

    const token = createSessionToken(toSessionPayload(user));
    const response = NextResponse.json({
      message: 'Login successful',
      token,
      user: { ...toSessionUser(user), role: effectiveRole },
    });
    setAuthCookie(response, token);

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
