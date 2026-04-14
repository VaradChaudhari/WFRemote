'use client';

import Link from 'next/link';
import { AtSign, Globe, Send } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="container-page py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">WFRemote</h3>
            <p className="text-sm leading-7 text-slate-300">
              Work from anywhere with curated stays, workation packages, and a thriving remote
              community.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-slate-300 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/explore" className="text-sm text-slate-300 hover:text-white">
                  Explore
                </Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="text-sm text-slate-300 hover:text-white">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-sm text-slate-300 hover:text-white">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-sm text-slate-300 hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-sm text-slate-300 hover:text-white">
                  Help
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-slate-300 hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 hover:text-white"
                aria-label="Website"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 hover:text-white"
                aria-label="Updates"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 hover:text-white"
                aria-label="Email"
              >
                <AtSign className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} WFRemote. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
