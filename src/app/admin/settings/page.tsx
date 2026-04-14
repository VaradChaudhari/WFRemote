import Link from 'next/link';
import { KeyRound, SlidersHorizontal } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <main className="grid gap-6">
      <section className="card p-8">
        <p className="badge w-fit">
          <SlidersHorizontal className="h-4 w-4 text-[color:var(--secondary)]" />
          Settings
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-white">Admin settings</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Your admin tools are active under Dashboard, Users, Jobs, Blogs, and the super-admin
          management section. Password changes now go through Gmail OTP verification before a new
          password can be saved.
        </p>
      </section>

      <section className="card p-8">
        <p className="badge w-fit">
          <KeyRound className="h-4 w-4 text-[color:var(--secondary)]" />
          Password reset
        </p>
        <h2 className="mt-4 text-xl font-semibold text-white">Reset password securely</h2>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Use the shared password reset flow for user, admin, and super-admin accounts. We send an
          OTP to the Gmail address on the account before allowing the password update.
        </p>
        <Link href="/forgot-password" className="btn-primary mt-5">
          Reset password with email verification
        </Link>
      </section>
    </main>
  );
}
