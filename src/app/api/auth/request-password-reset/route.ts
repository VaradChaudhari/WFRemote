import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { sendOtpEmail } from '@/lib/email';
import { generateOtp, getOtpExpiryDate } from '@/lib/otp';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { email } = await request.json();
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const user = await User.findOne({ email: normalizedEmail, isVerified: true });
    if (user) {
      const otp = generateOtp();
      user.otp = otp;
      user.otpPurpose = 'password-reset';
      user.otpExpires = getOtpExpiryDate();
      await user.save();

      await sendOtpEmail({
        email: normalizedEmail,
        subject: 'WFRemote Password Reset OTP',
        heading: 'Use this OTP to reset your WFRemote password',
        otp,
      });
    }

    return NextResponse.json({
      message: 'If an account exists for this email, a verification OTP has been sent.',
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
