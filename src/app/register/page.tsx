'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'register' | 'otp'>('register');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      alert('Password must be at least 8 characters');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        setStep('otp');
        alert('OTP sent to your email');
      } else {
        alert([data.error, data.details].filter(Boolean).join('\n'));
      }
    } catch {
      alert('Error sending OTP');
    }
    setLoading(false);
  };

  const verifyOtp = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/verify-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();
      if (response.ok) {
        alert('Registration successful! Please login.');
        router.push('/login');
      } else {
        alert(data.error);
      }
    } catch {
      alert('Error verifying OTP');
    }
    setLoading(false);
  };

  return (
    <div className="container-page py-16">
      <div className="mx-auto max-w-md card p-8">
        <div className="text-center">
          <p className="badge mx-auto w-fit">WFRemote Account</p>
          <h1 className="mt-4 text-3xl font-bold text-white">Register</h1>
          <p className="mt-3 text-sm text-slate-300">
            Create your user account and verify it with Gmail OTP.
          </p>
        </div>

        {step === 'register' ? (
          <form onSubmit={handleRegister} className="mt-8">
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-slate-200">Email</label>
              <input
                type="email"
                suppressHydrationWarning
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                required
              />
            </div>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-slate-200">Password</label>
              <input
                type="password"
                suppressHydrationWarning
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                required
                minLength={8}
              />
            </div>
            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-slate-200">Confirm Password</label>
              <input
                type="password"
                suppressHydrationWarning
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                required
                minLength={8}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? 'Sending OTP...' : 'Register & Send OTP'}
            </button>
          </form>
        ) : (
          <div className="mt-8">
            <p className="mb-4 text-sm text-slate-300">
              We sent a verification OTP to <span className="font-semibold text-white">{email}</span>.
            </p>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-slate-200">OTP</label>
              <input
                type="text"
                suppressHydrationWarning
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                autoComplete="one-time-code"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-white/25"
                required
              />
            </div>
            <button
              onClick={verifyOtp}
              disabled={loading}
              className="btn-primary mb-4 w-full disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            <button
              onClick={() => setStep('register')}
              className="btn-secondary w-full"
            >
              Back
            </button>
          </div>
        )}

        <p className="mt-5 text-center text-sm text-slate-300">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-orange-300 transition hover:text-orange-200">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
