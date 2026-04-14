import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow accessing the dev server from LAN IPs.
  // Required for Next.js dev assets (e.g. HMR) when opening `http://192.168.x.x:3000`.
  allowedDevOrigins: [
    'http://192.168.1.39:3000',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    '192.168.1.39',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "media.istockphoto.com" },
      { protocol: "https", hostname: "thescalers.com" },
      { protocol: "https", hostname: "images.contentstack.io" },
      { protocol: "https", hostname: "s7ap1.scene7.com" },
      { protocol: "https", hostname: "makaanexpert.com" },
      { protocol: "https", hostname: "etimg.etb2bimg.com" },
      { protocol: "https", hostname: "nomadgao.com" },
      { protocol: "https", hostname: "addressadvisors.com" },
      { protocol: "https", hostname: "lh7-rt.googleusercontent.com" },
      { protocol: "https", hostname: "bulbulonthewing.com" },
      { protocol: "https", hostname: "www.zingbus.com" },
      { protocol: "https", hostname: "connectivechiropractic.co.uk" },
      { protocol: "https", hostname: "www.investopedia.com" },
      { protocol: "https", hostname: "img.jagranjosh.com" },
      { protocol: "https", hostname: "www.bootstrapdash.com" },
      { protocol: "https", hostname: "www.indianholiday.com" },

      // ✅ ADD THESE (IMPORTANT)
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "streetviewpixels-pa.googleapis.com" },
      { protocol: "https", hostname: "drive.google.com" },
    ],
  },
};

export default nextConfig;