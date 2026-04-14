'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import AppImageClient from '@/components/ui/AppImageClient';

type HeroProps = {
  content?: HomeContent['hero'];
};

export default function Hero({ content = defaultHomeContent.hero }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % content.slides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [content.slides.length]);

  return (
    <section className="relative min-h-[76vh] overflow-hidden text-white">
      <div className="absolute inset-0">
        {content.slides.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <AppImageClient
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,15,28,0.82)_0%,rgba(17,24,39,0.6)_45%,rgba(17,24,39,0.3)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[76vh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur">
            <CalendarDays className="h-4 w-4" />
            {content.badgeText}
          </div>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
            {content.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/explore"
              className="btn-primary w-full sm:w-auto"
            >
              {content.primaryButton}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary w-full text-center sm:w-auto"
            >
              {content.secondaryButton}
            </Link>
          </div>

          <div className="mt-10 flex gap-3">
            {content.slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex ? 'w-10 bg-white' : 'w-2.5 bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
