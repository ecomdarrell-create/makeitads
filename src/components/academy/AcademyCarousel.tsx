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
    const cardWidth = card?.clientWidth ?? 360;
    const gap = 24;
    el.scrollBy({ left: direction === 'left' ? -(cardWidth + gap) : cardWidth + gap, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-4 w-32 rounded bg-slate-100 animate-pulse mb-3" />
          <div className="h-8 w-72 rounded bg-slate-100 animate-pulse mb-8" />
          <div className="flex gap-6 overflow-hidden">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-[300px] sm:w-[360px] h-[380px] rounded-2xl bg-slate-50 animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section id="a-la-une" className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* En-tête de section plus aéré */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] text-[#6366F1] mb-3">À la une</p>
            <h2 className="text-2xl md:text-3xl font-semibold leading-tight text-[#111827]">
              Ressources pour <span className="text-[#6366F1]">entrepreneurs</span>
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#64748B] leading-relaxed">
              Guides et tactiques concrètes pour structurer vos campagnes et développer votre activité.
            </p>
          </div>
          
          {/* Boutons de navigation */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => scroll('left')} 
              disabled={!canScrollLeft} 
              aria-label="Précédent" 
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all hover:border-[#6366F1] hover:text-[#6366F1] hover:shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button 
              onClick={() => scroll('right')} 
              disabled={!canScrollRight} 
              aria-label="Suivant" 
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-all hover:border-[#6366F1] hover:text-[#6366F1] hover:shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel des cartes */}
        <div ref={scrollRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {posts.map((post) => (
            <Link 
              key={post.id} 
              href={`/insights/${post.slug}`} 
              data-card 
              className="group flex-shrink-0 w-[300px] sm:w-[360px] snap-start flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#6366F1]/30 hover:shadow-lg"
            >
              {/* Image avec effet de zoom subtil */}
              {post.cover_url && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <Image 
                    src={post.cover_url} 
                    alt={post.title} 
                    fill 
                    sizes="(max-width: 640px) 300px, 360px" 
                    className="object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                </div>
              )}
              
              {/* Contenu de la carte : PLUS AÉRÉ */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${CATEGORY_COLORS[post.category]}`}>
                    {CATEGORY_LABELS[post.category]}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {post.reading_time_minutes} min
                  </span>
                </div>
                
                <h3 className="mb-3 line-clamp-2 text-base sm:text-lg font-bold leading-snug text-[#111827] group-hover:text-[#6366F1] transition-colors">
                  {post.title}
                </h3>
                
                <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 mb-5">
                  {post.excerpt}
                </p>
                
                {/* ÉLÉMENT DE CONVERSION : Bouton pilule en bas de carte */}
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs font-medium text-slate-400">
                    {formatDateFR(post.published_at)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6366F1]/10 px-3.5 py-1.5 text-xs font-semibold text-[#6366F1] transition-all group-hover:bg-[#6366F1] group-hover:text-white">
                    Lire l'article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Principal en bas de section */}
        <div className="mt-12 flex justify-center">
          <Link 
            href="/insights" 
            className="group inline-flex items-center gap-2 rounded-full border border-[#6366F1] bg-white px-6 py-3 text-sm font-semibold text-[#6366F1] shadow-sm transition-all hover:bg-[#6366F1] hover:text-white hover:shadow-md"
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