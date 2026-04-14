'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState<'request' | 'reset'>('request');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  async function requestOtp(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/auth/request-password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatusMessage(data.error || 'Unable to send reset OTP.');
        return;
      }

      setStep('reset');
      setStatusMessage(data.message);
    } catch {
      setStatusMessage('Unable to send reset OTP.');
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatusMessage(data.error || 'Unable to reset password.');
        return;
      }

      setStatusMessage(data.message);
      router.push('/login');
    } catch {
      setStatusMessage('Unable to reset password.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-16">
      <div className="mx-auto max-w-md card p-8">
        <div className="text-center">
          <p className="badge mx-auto w-fit">Secure Reset</p>
          <h1 className="mt-4 text-3xl font-bold text-white">Forgot password</h1>
          <p className="mt-3 text-sm text-slate-300">
            Reset your user, admin, or super-admin password using Gmail OTP verification.
          </p>
        </div>

        {statusMessage ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
            {statusMessage}
          </div>
        ) : null}

        {step === 'request' ? (
          <form onSubmit={requestOtp} className="mt-8">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">Email</span>
              <input
                type="email"
                suppressHydrationWarning
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                required
              />
            </label>
            <button type="submit" disabled={loading} className="btn-primary mt-6 w-full disabled:opacity-50">
              {loading ? 'Sending OTP...' : 'Send reset OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={resetPassword} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">OTP</span>
              <input
                type="text"
                suppressHydrationWarning
                value={otp}
                onChange={(event) => setOtp(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-200">New password</span>
              <input
                type="password"
                suppressHydrationWarning
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                minLength={8}
                required
              />
            </label>
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? 'Updating password...' : 'Verify OTP & Reset password'}
            </button>
            <button type="button" onClick={() => setStep('request')} className="btn-secondary w-full">
              Back
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-sm text-slate-300">
          Remembered it?{' '}
          <Link href="/login" className="font-semibold text-orange-300 transition hover:text-orange-200">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
