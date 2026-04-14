import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/mongodb';
import { sendOtpEmail } from '@/lib/email';
import { generateOtp, getOtpExpiryDate } from '@/lib/otp';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { email, password } = await request.json();
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Generate OTP
    const otp = generateOtp();

    // Create user with temp data, but don't leave a half-created account
    // if email delivery is not configured / fails.
    const user = await User.create({
      email: normalizedEmail,
      password: hashedPassword,
      otp,
      otpPurpose: 'registration',
      otpExpires: getOtpExpiryDate(),
      role: 'user',
      isVerified: false,
    });

    try {
      await sendOtpEmail({
        email: normalizedEmail,
        subject: 'WFRemote Registration OTP',
        heading: 'Use this OTP to verify your WFRemote account',
        otp,
      });
    } catch (emailError) {
      await User.deleteOne({ _id: user._id });
      const message = emailError instanceof Error ? emailError.message : 'Unable to send OTP email';
      return NextResponse.json(
        { error: 'Unable to send OTP email', details: message },
        { status: 503 }
      );
    }

    return NextResponse.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: 'Internal server error', details: message }, { status: 500 });
  }
}
