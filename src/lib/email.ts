import nodemailer from 'nodemailer';

function getTransporter() {
  const smtpUser = process.env.GMAIL_USER;
  const smtpPass = process.env.GMAIL_APP_PASSWORD;

  if (!smtpUser || !smtpPass) {
    throw new Error('Email service not configured');
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
}

export async function sendOtpEmail({
  email,
  subject,
  heading,
  otp,
}: {
  email: string;
  subject: string;
  heading: string;
  otp: string;
}) {
  const smtpUser = process.env.GMAIL_USER;
  if (!smtpUser) {
    throw new Error('Email service not configured');
  }

  const transporter = getTransporter();

  await transporter.sendMail({
    from: smtpUser,
    to: email,
    subject,
    text: `${heading}: ${otp}. It expires in 10 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>${subject}</h2>
        <p>${heading}</p>
        <p style="font-size: 24px; font-weight: 700; letter-spacing: 0.2em;">${otp}</p>
        <p>This OTP expires in 10 minutes.</p>
      </div>
    `,
  });
}
