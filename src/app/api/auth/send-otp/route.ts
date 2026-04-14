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

    const otp = generateOtp();

    let user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      user = new User({
        email: normalizedEmail,
        password: 'temporary-unverified-password',
        role: 'user',
        otp,
        otpPurpose: 'registration',
        otpExpires: getOtpExpiryDate(),
      });
    } else {
      user.otp = otp;
      user.otpPurpose = user.isVerified ? 'password-reset' : 'registration';
      user.otpExpires = getOtpExpiryDate();
    }
    await user.save();

    await sendOtpEmail({
      email: normalizedEmail,
      subject: 'WFRemote OTP Verification',
      heading: user.isVerified
        ? 'Use this OTP to reset your WFRemote password'
        : 'Use this OTP to verify your WFRemote account',
      otp,
    });

    return NextResponse.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error in send-otp:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal server error', details: message },
      { status: 500 }
    );
  }
}
