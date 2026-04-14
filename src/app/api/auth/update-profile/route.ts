import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import {
  createSessionToken,
  requireSession,
  setAuthCookie,
  toSessionPayload,
  toSessionUser,
} from '@/lib/auth';
import { normalizeProfilePhotoUrl } from '@/lib/photo-url';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const session = requireSession(request);
    const { name, phone, address, photo, bio } = await request.json();

    const user = await User.findById(session.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.address = address || user.address;
    const normalizedPhoto = normalizeProfilePhotoUrl(photo);
    user.photo = normalizedPhoto || user.photo;
    user.bio = bio || user.bio;

    await user.save();

    const token = createSessionToken(toSessionPayload(user));
    const response = NextResponse.json({
      message: 'Profile updated',
      token,
      user: toSessionUser(user),
    });
    setAuthCookie(response, token);

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
