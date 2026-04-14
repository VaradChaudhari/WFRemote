'use client';

import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import AutoImageCarousel from './AutoImageCarousel';
import { defaultHomeContent, type HomeContent } from '@/lib/home-content';
import SectionHeading from '@/components/ui/SectionHeading';
import AppImageClient from '@/components/ui/AppImageClient';

type BlogResourcesProps = {
  content?: HomeContent['blogResources'];
};

export default function BlogResources({
  content = defaultHomeContent.blogResources,
}: BlogResourcesProps) {
  const [activePostIndex, setActivePostIndex] = useState<number | null>(null);
  const activePost =
    typeof activePostIndex === 'number' ? (content.posts[activePostIndex] ?? null) : null;

  return (
    <section className="section bg-slate-950">
      <div className="container-page">
        <SectionHeading badge="Resources" title={content.title} subtitle={content.subtitle} />
        <div className="mb-12">
          <AutoImageCarousel slides={content.slides} heightClassName="h-72 md:h-80" />
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.posts.map((post, idx) => {
            const safeImageSrc = post.image || content.slides[0]?.src || '/wfremote-logo.png';
            return (
            <article key={idx} className="card card-hover overflow-hidden">
              <div className="relative h-40">
                <AppImageClient
                  src={safeImageSrc}
                  alt={post.title ?? 'Blog image'}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="badge">{post.category}</span>
                  <span className="text-xs text-slate-400">{post.date}</span>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-white">{post.title}</h3>
                <button
                  type="button"
                  onClick={() => setActivePostIndex(idx)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[color:var(--primary)] transition hover:text-white"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          )})}
        </div>
      </div>

      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 shadow-2xl">
            <button
              type="button"
              aria-label="Close popup"
              onClick={() => setActivePostIndex(null)}
              className="absolute right-5 top-5 z-10 rounded-full border border-white/10 bg-white/10 p-2 text-slate-100 shadow-md transition hover:bg-white/15"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-72">
              <AppImageClient
                src={activePost.image || content.slides[0]?.src || '/wfremote-logo.png'}
                alt={activePost.title ?? 'Blog image'}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-16">
                <span className="badge">{activePost.category}</span>
                <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">{activePost.title}</h3>
                <p className="mt-2 text-sm text-white/85">{activePost.date}</p>
              </div>
            </div>

            <div className="max-h-[calc(90vh-18rem)] overflow-y-auto p-6 md:p-8">
              <div className="space-y-4 text-sm leading-7 text-slate-200 md:text-base">
                {(activePost.details ?? []).map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
