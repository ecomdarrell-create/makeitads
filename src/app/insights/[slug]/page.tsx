import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Clock, ArrowLeft, Calendar, ArrowRight } from 'lucide-react';
import GlobalNavbar from '@/components/shared/GlobalNavbar';
import GlobalFooter from '@/components/shared/GlobalFooter';
import { formatDateFR } from '@/lib/academy/helpers';
import { CATEGORY_LABELS, CATEGORY_COLORS, type BlogPost } from '@/lib/academy/types';
import { ArticleContent } from '@/components/academy/ArticleContent';

export const revalidate = 300;

async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  return (data as BlogPost) || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Article introuvable' };

  const title = post.meta_title || post.title;
  const description = post.meta_description || post.excerpt;
  const rawImage = post.og_image_url || post.cover_url;
  const image = rawImage
    ? (rawImage.startsWith('http') ? rawImage : `https://makeitads.pro${rawImage}`)
    : 'https://makeitads.pro/images/og-image.png';

  return {
    title,
    description,
    alternates: { canonical: `https://makeitads.pro/insights/${post.slug}` },
    openGraph: {
      type: 'article',
      title,
      description,
      url: `https://makeitads.pro/insights/${post.slug}`,
      images: [{ url: image, width: 1600, height: 900, alt: title }],
      publishedTime: post.published_at || undefined,
      authors: [post.author_name],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function InsightsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const isAuthenticated = !!user;
  const generateLink = isAuthenticated ? '/dashboard/generate' : '/signup?redirect=/dashboard/generate';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.cover_url || 'https://makeitads.pro/images/og-image.png',
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: { '@type': 'Organization', name: post.author_name },
    publisher: { '@type': 'Organization', name: 'MakeItAds', logo: { '@type': 'ImageObject', url: 'https://makeitads.pro/favicon-96x96.png' } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://makeitads.pro/insights/${post.slug}` },
  };

  const authorInitial = post.author_name.trim().charAt(0).toUpperCase() || 'M';

  return (
    <main className="min-h-screen bg-[linear-gradient(160deg,#F4F4FA_0%,#E0E7FF_100%)] text-[#050A2B]">
      <GlobalNavbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-gray-200/50 bg-white/40 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-4 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28">
          <nav className="mb-6 flex items-center gap-1.5 text-xs text-[#475569] sm:text-sm">
            <Link href="/insights" className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#F4511E]">
              <ArrowLeft className="h-3.5 w-3.5" /> À la une
            </Link>
            <span className="text-gray-300">/</span>
            <span className="truncate font-medium text-[#475569]">{CATEGORY_LABELS[post.category]}</span>
          </nav>

          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10.5px] font-semibold ring-1 ring-inset ${CATEGORY_COLORS[post.category]}`}>
              {CATEGORY_LABELS[post.category]}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-[#475569]">
              <Clock className="h-3 w-3" /> {post.reading_time_minutes} min
            </span>
            <span className="h-1 w-1 rounded-full bg-gray-300" />
            <span className="flex items-center gap-1 text-[11px] text-[#475569]">
              <Calendar className="h-3 w-3" /> {formatDateFR(post.published_at)}
            </span>
          </div>

          <h1 className="mb-4 text-[1.65rem] font-extrabold leading-[1.15] tracking-tight text-[#050A2B] sm:text-4xl md:text-[2.75rem]">
            {post.title}
          </h1>

          <p className="mb-6 text-[14.5px] leading-relaxed text-[#475569] sm:text-base md:text-[17px]">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4511E] text-[13px] font-bold text-white shadow-sm">
              {authorInitial}
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#050A2B] sm:text-[13px]">{post.author_name}</p>
              <p className="text-[10.5px] text-[#475569] sm:text-[11px]">MakeItAds · À la une</p>
            </div>
          </div>
        </div>
      </section>

      {post.cover_url && (
        <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 sm:pt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
            <Image src={post.cover_url} alt={post.title} fill priority sizes="(max-width: 768px) 100vw, 1024px" className="object-cover" />
          </div>
        </div>
      )}

      <article className="article-content mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-6 sm:pt-12">
        <ArticleContent html={post.content} generateLink={generateLink} />

        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-1.5 border-t border-gray-200 pt-8">
            <span className="mr-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#475569]">Tags</span>
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-[10.5px] font-medium text-[#475569] transition-colors hover:border-[#F4511E]/30 hover:bg-orange-50 hover:text-[#F4511E]">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#F4511E]/20 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#F4511E]/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#F4511E]/5 blur-3xl" />

          <div className="relative">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F4511E]" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F4511E]">Passez à l&apos;action</span>
            </div>
            <h3 className="mb-2 text-lg font-bold leading-tight text-[#050A2B] sm:text-xl">
              Générez votre stratégie publicitaire en 5 minutes
            </h3>
            <p className="mb-5 max-w-md text-[12.5px] leading-relaxed text-[#475569] sm:text-sm">
              MakeItAds analyse votre activité et produit une stratégie complète : ciblage, hooks, scripts WhatsApp et budget alloué.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Link
                href={generateLink}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F4511E] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-md shadow-[#F4511E]/20 transition-all hover:bg-[#d93a10] sm:text-[13px]"
              >
                {isAuthenticated ? 'Créer ma stratégie' : 'Créer un compte gratuit'}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/insights"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#000000] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#1a1a1a] sm:text-[12.5px]"
              >
                Lire d&apos;autres articles
              </Link>
            </div>
          </div>
        </div>
      </article>

      <GlobalFooter />
    </main>
  );
}