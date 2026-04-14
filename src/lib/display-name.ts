import type { SessionUser } from '@/lib/auth';

type DisplayNameInput = {
  name?: string | null;
  email?: string | null;
  role?: SessionUser['role'] | string | null;
};

function toTitleCase(value: string) {
  return value
    .trim()
    .replace(/[_\-.]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function getDisplayName({ name, email, role }: DisplayNameInput): string {
  const trimmedName = (name ?? '').trim();
  if (trimmedName) return trimmedName;

  const trimmedEmail = (email ?? '').trim();
  if (trimmedEmail) {
    const localPart = trimmedEmail.split('@')[0] ?? '';
    const cleaned = localPart.replace(/[^a-zA-Z0-9._-]/g, '').trim();
    if (cleaned) return toTitleCase(cleaned);
  }

  if (role === 'super-admin') return 'Super Admin';
  if (role === 'admin') return 'Admin';
  return 'User';
}

export function getDisplayLoginId({
  email,
  role,
  username,
}: Pick<DisplayNameInput, 'email' | 'role'> & { username?: string | null }): string {
  const trimmedUsername = (username ?? '').trim().toLowerCase();
  if (trimmedUsername) {
    // If the account has a stored username, always prefer it for display.
    return trimmedUsername;
  }

  const trimmedEmail = (email ?? '').trim();
  if (!trimmedEmail) {
    return role === 'super-admin' ? 'varad@admin' : role === 'admin' ? 'admin@admin' : '';
  }

  const localPart = trimmedEmail.split('@')[0] ?? '';
  const cleaned = localPart.replace(/[^a-zA-Z0-9._-]/g, '').trim();
  if (!cleaned) {
    return trimmedEmail;
  }

  // For admin accounts, display a role-scoped login id regardless of the actual email domain.
  // This keeps OTP/auth tied to the real email while presenting the requested admin-style id.
  if (role === 'admin') return `${cleaned}@admin`;
  if (role === 'super-admin') return 'varad@admin';
  return trimmedEmail;
}

