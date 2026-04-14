import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { createSessionToken, setAuthCookie, toSessionPayload, toSessionUser } from '@/lib/auth';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { email, otp } = await request.json();
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !otp) {
      return NextResponse.json({ error: 'Email and OTP are required' }, { status: 400 });
    }

    const user = await User.findOne({
      email: normalizedEmail,
      otp,
      otpExpires: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });
    }

    // Clear OTP
    user.otp = undefined;
    user.otpExpires = undefined;
    user.otpPurpose = undefined;
    if (!user.isVerified) {
      user.isVerified = true;
    }
    await user.save();

    const token = createSessionToken(toSessionPayload(user));
    const response = NextResponse.json({
      message: 'OTP verified',
      token,
      user: {
        ...toSessionUser(user),
        isVerified: user.isVerified,
      },
    });
    setAuthCookie(response, token);

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
