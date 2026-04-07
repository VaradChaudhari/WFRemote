import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    console.log('Connecting to database...');
    await dbConnect();
    console.log('Database connected');

    const { email } = await request.json();
    console.log('Email received:', email);

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('OTP generated:', otp);

    // Save OTP to user or create temp user
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email, otp, otpExpires: new Date(Date.now() + 10 * 60 * 1000) }); // 10 minutes
      console.log('New user created');
    } else {
      user.otp = otp;
      user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      console.log('Existing user updated');
    }
    await user.save();
    console.log('User saved');

    // Send email
    console.log('Creating transporter...');
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: 'varadchaudhari51@gmail.com',
        pass: 'gbue vauw ropo uooo',
      },
    });

    const mailOptions = {
      from: 'varadchaudhari51@gmail.com',
      to: email,
      subject: 'WFRemote OTP Verification',
      text: `Your OTP for WFRemote is: ${otp}. It expires in 10 minutes.`,
    };

    console.log('Sending email...');
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');

    return NextResponse.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error in send-otp:', error);
    return NextResponse.json({ error: 'Internal server error', details: error.message }, { status: 500 });
  }
}