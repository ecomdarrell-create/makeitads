'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Clock, BookOpen } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { CATEGORY_LABELS, CATEGORY_COLORS, type BlogPost } from '@/lib/academy/types';
import { formatDateFR } from '@/lib/academy/helpers';

type CarouselPost = Pick<BlogPost, 'id' | 'slug' | 'title' | 'excerpt' | 'cover_url' | 'category' | 'reading_time_minutes' | 'published_at'>;

export function AcademyCarousel() {
  const [posts, setPosts] = useState<CarouselPost[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from('blog_posts')
          .select('id, slug, title, excerpt, cover_url, category, reading_time_minutes, published_at')
          .eq('status', 'published')
          .order('published_at', { ascending: false })
          .limit(4);
        setPosts((data || []) as CarouselPost[]);
      } catch (err) {
        console.error('[AcademyCarousel] load error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || posts.length === 0) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [posts.length]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const cardWidth = card?.clientWidth ?? 300;
    const gap = 16;
    el.scrollBy({ left: direction === 'left' ? -(cardWidth + gap) : cardWidth + gap, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="py-16 md:py-24" style={{ backgroundColor: "var(--ml-bg)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-4 w-32 rounded bg-[var(--ml-surface)] animate-pulse mb-3" />
          <div className="h-8 w-72 rounded bg-[var(--ml-surface)] animate-pulse mb-8" />
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-[260px] sm:w-[300px] h-[320px] rounded-[var(--ml-radius-md)] bg-[var(--ml-surface)] animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section id="a-la-une" className="relative py-16 md:py-24 overflow-hidden" style={{ backgroundColor: "var(--ml-bg)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--ml-orange)" }}>À la une</p>
            <h2 className="text-2xl md:text-3xl font-semibold leading-tight text-[var(--ml-navy)]">
              Ressources pour <span style={{ color: "var(--ml-orange)" }}>entrepreneurs</span>
            </h2>
            <p className="mt-3 text-sm md:text-base leading-relaxed" style={{ color: "var(--ml-navy-60)" }}>
              Guides et tactiques concrètes pour structurer vos campagnes et développer votre activité.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              aria-label="Précédent"
              className="flex h-9 w-9 items-center justify-center rounded-full border bg-[var(--ml-surface)] text-[var(--ml-navy)] transition-all hover:border-[var(--ml-orange)] disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ borderColor: "var(--ml-border)" }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              aria-label="Suivant"
              className="flex h-9 w-9 items-center justify-center rounded-full border bg-[var(--ml-surface)] text-[var(--ml-navy)] transition-all hover:border-[var(--ml-orange)] disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ borderColor: "var(--ml-border)" }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/insights/${post.slug}`}
              data-card
              className="group flex-shrink-0 w-[260px] sm:w-[300px] snap-start flex flex-col overflow-hidden rounded-[var(--ml-radius-md)] border bg-[var(--ml-surface)] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--ml-orange)]"
              style={{ borderColor: "var(--ml-border)" }}
            >
              {post.cover_url && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--ml-blue-soft)]">
                  <Image
                    src={post.cover_url}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 260px, 300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-semibold ring-1 ring-inset ${CATEGORY_COLORS[post.category]}`}>
                    {CATEGORY_LABELS[post.category]}
                  </span>
                  <span className="flex items-center gap-1 text-[9px]" style={{ color: "var(--ml-navy-60)" }}>
                    <Clock className="h-2.5 w-2.5" />
                    {post.reading_time_minutes} min
                  </span>
                </div>

                <h3 className="mb-2 line-clamp-2 text-sm font-bold leading-snug text-[var(--ml-navy)] group-hover:text-[var(--ml-orange)] transition-colors">
                  {post.title}
                </h3>

                <p className="line-clamp-3 flex-1 text-[11px] leading-relaxed mb-3" style={{ color: "var(--ml-navy-60)" }}>
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--ml-border)" }}>
                  <span className="text-[9px] font-medium" style={{ color: "var(--ml-navy-60)" }}>
                    {formatDateFR(post.published_at)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-semibold text-white transition-all group-hover:opacity-90" style={{ backgroundColor: "var(--ml-orange-btn)" }}>
                    Lire
                    <ArrowRight className="h-2.5 w-2.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/insights"
            className="group inline-flex items-center gap-2 rounded-full border bg-[var(--ml-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ml-navy)] shadow-sm transition-all hover:border-[var(--ml-orange)]"
            style={{ borderColor: "var(--ml-border)" }}
          >
            <BookOpen className="h-4 w-4" />
            Voir tous les articles
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}