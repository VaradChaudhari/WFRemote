import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import type { NextRequest, NextResponse } from 'next/server';
import User from '@/models/User';

export const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
export const AUTH_COOKIE_NAME = 'wfremote_session';
export const ADMIN_EMAIL = 'varad@admin';
export const ADMIN_PASSWORD = process.env.SUPER_ADMIN_PASSWORD || 'Varadadmin@2003';

export type UserRole = 'admin' | 'super-admin' | 'user';

export type SessionPayload = {
  userId: string;
  email: string;
  username?: string;
  name?: string;
  role: UserRole;
  phone?: string;
  address?: string;
  photo?: string;
  bio?: string;
};

export type SessionUser = {
  id: string;
  email: string;
  username?: string;
  name?: string;
  role: UserRole;
  phone?: string;
  address?: string;
  photo?: string;
  bio?: string;
};

type UserLike = {
  _id?: unknown;
  id?: unknown;
  email: string;
  username?: string | null;
  name?: string | null;
  role?: string | null;
  phone?: string | null;
  address?: string | null;
  photo?: string | null;
  bio?: string | null;
};

function normalizeRole(role?: string | null): UserRole {
  if (role === 'admin' || role === 'super-admin') {
    return role;
  }

  return 'user';
}

export function isSuperAdminEmail(email: string) {
  return email.trim().toLowerCase() === ADMIN_EMAIL;
}

export function toSessionUser(user: UserLike): SessionUser {
  return {
    id: String(user._id ?? user.id ?? ''),
    email: user.email,
    username: user.username ?? undefined,
    name: user.name ?? undefined,
    role: normalizeRole(user.role),
    phone: user.phone ?? undefined,
    address: user.address ?? undefined,
    photo: user.photo ?? undefined,
    bio: user.bio ?? undefined,
  };
}

export function toSessionPayload(user: UserLike): SessionPayload {
  const sessionUser = toSessionUser(user);

  return {
    userId: sessionUser.id,
    email: sessionUser.email,
    username: sessionUser.username,
    name: sessionUser.name,
    role: sessionUser.role,
    phone: sessionUser.phone,
    address: sessionUser.address,
    photo: sessionUser.photo,
    bio: sessionUser.bio,
  };
}

export function createSessionToken(payload: SessionPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifySessionToken(token: string) {
  return jwt.verify(token, JWT_SECRET) as SessionPayload;
}

export function setAuthCookie(response: NextResponse, token: string) {
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearAuthCookie(response: NextResponse) {
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}

export function getTokenFromRequest(request: NextRequest) {
  return request.headers.get('authorization')?.replace('Bearer ', '');
}

export function requireSession(
  request: NextRequest,
  allowedRoles?: UserRole[]
) {
  const token = getTokenFromRequest(request);
  if (!token) {
    throw new Error('Unauthorized');
  }

  const session = verifySessionToken(token);
  if (allowedRoles?.length && !allowedRoles.includes(session.role)) {
    throw new Error('Forbidden');
  }

  return session;
}

export async function getSessionFromCookieStore() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    const session = verifySessionToken(token);
    return {
      id: session.userId,
      email: session.email,
      username: session.username,
      name: session.name,
      role: session.role,
      phone: session.phone,
      address: session.address,
      photo: session.photo,
      bio: session.bio,
    } satisfies SessionUser;
  } catch {
    return null;
  }
}

export async function ensureSuperAdminAccount() {
  const existingUser = await User.findOne({ email: ADMIN_EMAIL });
  if (existingUser) {
    let hasChanges = false;

    if (existingUser.role !== 'super-admin') {
      existingUser.role = 'super-admin';
      hasChanges = true;
    }

    if (!existingUser.isVerified) {
      existingUser.isVerified = true;
      hasChanges = true;
    }

    if (!existingUser.username || existingUser.username !== ADMIN_EMAIL) {
      existingUser.username = ADMIN_EMAIL;
      hasChanges = true;
    }

    if (!existingUser.name) {
      existingUser.name = 'Super Admin';
      hasChanges = true;
    }

    if (!existingUser.password) {
      existingUser.password = await bcrypt.hash(ADMIN_PASSWORD, 12);
      hasChanges = true;
    }

    if (!existingUser.adminPasswordPreview) {
      existingUser.adminPasswordPreview = ADMIN_PASSWORD;
      hasChanges = true;
    }

    if (hasChanges) {
      await existingUser.save();
    }

    return existingUser;
  }

  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

  return User.create({
    email: ADMIN_EMAIL,
    username: ADMIN_EMAIL,
    name: 'Super Admin',
    password: hashedPassword,
    role: 'super-admin',
    isVerified: true,
    adminPasswordPreview: ADMIN_PASSWORD,
  });
}
