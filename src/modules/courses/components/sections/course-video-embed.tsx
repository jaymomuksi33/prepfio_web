'use client';

import Image from 'next/image';
import { PlayCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface CourseVideoEmbedProps {
  url: string;
  posterSrc: string;
  title: string;
  /** Headline rendered above the video. */
  headline?: string;
  subline?: string;
}

export function CourseVideoEmbed({
  url,
  posterSrc,
  title,
  headline = "What you'll get in 90 seconds.",
  subline = "A walkthrough of the dashboard, question quality, and how the guarantee works.",
}: CourseVideoEmbedProps) {
  const [isInView, setIsInView] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="course-video" className="section">
      <div className="container max-w-5xl space-y-8">
        <header className="space-y-3 text-center">
          <span className="eyebrow">Watch a 90s walkthrough</span>
          <h2 className="display-h2 mx-auto max-w-3xl">{headline}</h2>
          <p className="lead mx-auto text-center">{subline}</p>
        </header>
        <div
          ref={ref}
          className="relative aspect-video w-full overflow-hidden rounded-3xl border border-border bg-bg-deep shadow-xl"
        >
          {hasPlayed && isInView ? (
            <iframe
              src={`${url}${url.includes('?') ? '&' : '?'}autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setHasPlayed(true)}
              className="group absolute inset-0 grid place-items-center"
              aria-label={`Play: ${title}`}
            >
              {posterSrc ? (
                <Image
                  src={posterSrc}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : null}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent"
              />
              <span className="relative grid h-20 w-20 place-items-center rounded-full bg-background/95 text-foreground shadow-2xl transition-transform group-hover:scale-110">
                <PlayCircle size={40} aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
