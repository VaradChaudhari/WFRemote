import Image, { type ImageProps } from 'next/image';
import { convertDriveLink } from '@/lib/photo-url';

type AppImageProps = Omit<ImageProps, 'src' | 'onError'> & {
  src: string | null | undefined;
  fallbackSrc?: string;
  useImgFallback?: boolean;
};

function isBlobOrDataUrl(value: string) {
  return value.startsWith('blob:') || value.startsWith('data:');
}

function getHostname(value: string) {
  try {
    return new URL(value).hostname;
  } catch {
    return null;
  }
}

// Keep in sync with `next.config.ts` remotePatterns hostnames.
const allowedRemoteHostnames = new Set<string>([
  'media.istockphoto.com',
  'thescalers.com',
  'images.contentstack.io',
  's7ap1.scene7.com',
  'makaanexpert.com',
  'etimg.etb2bimg.com',
  'nomadgao.com',
  'addressadvisors.com',
  'lh7-rt.googleusercontent.com',
  'drive.google.com',
  'bulbulonthewing.com',
  'www.zingbus.com',
  'connectivechiropractic.co.uk',
  'www.investopedia.com',
  'img.jagranjosh.com',
  'www.bootstrapdash.com',
  'images.unsplash.com',
  'streetviewpixels-pa.googleapis.com',
  'www.indianholiday.com',
]);

function canUseNextImage(src: string) {
  if (!src) return false;
  if (src.startsWith('/')) return true;
  if (isBlobOrDataUrl(src)) return false;
  const hostname = getHostname(src);
  if (!hostname) return false;
  return allowedRemoteHostnames.has(hostname);
}

export default function AppImage({
  src,
  fallbackSrc = '/wfremote-logo.png',
  useImgFallback,
  alt,
  ...props
}: AppImageProps) {
  const resolvedSrc = convertDriveLink(src) ?? fallbackSrc;

  const shouldUseNext =
    useImgFallback ? false : resolvedSrc.startsWith('/') || canUseNextImage(resolvedSrc);

  if (!shouldUseNext) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolvedSrc}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        loading="lazy"
      />
    );
  }

  return (
    <Image
      {...props}
      src={resolvedSrc}
      alt={alt}
    />
  );
}
