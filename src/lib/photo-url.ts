export function convertDriveLink(input?: string | null): string | undefined {
  const raw = (input ?? '').trim();
  if (!raw) return undefined;

  // If it's already a direct image URL, keep as-is.
  // (We also accept data URLs for quick testing.)
  if (/^data:image\//i.test(raw)) return raw;

  try {
    const url = new URL(raw);

    // Google Drive share links:
    // - https://drive.google.com/file/d/<id>/view?usp=sharing
    // - https://drive.google.com/open?id=<id>
    // - https://drive.google.com/uc?id=<id>&export=download
    if (url.hostname === 'drive.google.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      const fileIndex = parts.indexOf('file');
      if (fileIndex !== -1 && parts[fileIndex + 1] === 'd' && parts[fileIndex + 2]) {
        const id = parts[fileIndex + 2];
        return `https://drive.google.com/uc?export=view&id=${encodeURIComponent(id)}`;
      }

      const id = url.searchParams.get('id');
      if (id) {
        return `https://drive.google.com/uc?export=view&id=${encodeURIComponent(id)}`;
      }
    }

    // Some Google-hosted image links (common output from Drive) are already direct.
    // Example: https://lh3.googleusercontent.com/...
    return raw;
  } catch {
    // If it's not a valid URL, store the raw string (could be a relative URL).
    return raw;
  }
}

// Backwards compatible alias: this helper is not profile-specific anymore.
export const normalizeProfilePhotoUrl = convertDriveLink;

