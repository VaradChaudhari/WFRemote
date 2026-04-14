'use client';

import { useEffect, useState } from 'react';
import AppImageClient from '@/components/ui/AppImageClient';

type Slide = {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
};

type AutoImageCarouselProps = {
  slides: Slide[];
  heightClassName?: string;
};

export default function AutoImageCarousel({
  slides,
  heightClassName = 'h-72 md:h-96',
}: AutoImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className={`relative overflow-hidden rounded-[2rem] ${heightClassName}`}>
      {slides.map((slide, index) => (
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
            sizes="100vw"
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/10" />
          {(slide.title || slide.subtitle) && (
            <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
              {slide.title && <h3 className="text-2xl font-bold md:text-4xl">{slide.title}</h3>}
              {slide.subtitle && <p className="mt-2 max-w-xl text-sm text-white/90 md:text-base">{slide.subtitle}</p>}
            </div>
          )}
        </div>
      ))}

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <span
            key={`${slide.src}-dot`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === activeIndex ? 'w-8 bg-white' : 'w-2.5 bg-white/45'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
