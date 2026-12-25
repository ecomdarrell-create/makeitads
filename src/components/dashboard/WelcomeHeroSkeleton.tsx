'use client';

export function WelcomeHeroSkeleton() {
  return (
    <div
      className="relative overflow-hidden rounded-[20px] border p-4 sm:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
      style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.08)' }}
    >
      {/* Halo orange décoratif */}
      <div
        className="absolute top-0 right-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: 'rgba(244, 81, 30, 0.12)' }}
      />

      <div className="relative flex flex-col gap-4 sm:gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Partie gauche : titre + description */}
        <div className="flex-1 space-y-2">
          <div className="h-5 w-3/4 shimmer rounded" />
          <div className="h-3 w-full shimmer rounded" />
          <div className="h-3 w-5/6 shimmer rounded" />
        </div>

        {/* Partie droite : badge + boutons */}
        <div className="flex flex-col items-start sm:items-end gap-3 sm:gap-4">
          {/* Badge Plan + Crédits */}
          <div
            className="flex items-center gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full border"
            style={{ borderColor: 'rgba(5, 10, 43, 0.10)' }}
          >
            <div className="space-y-1">
              <div className="h-2.5 w-8 shimmer rounded" />
              <div className="h-4 w-16 shimmer rounded" />
            </div>
            <div className="h-6 sm:h-8 w-px bg-[#E2E8F0]" />
            <div className="space-y-1">
              <div className="h-2.5 w-12 shimmer rounded" />
              <div className="h-4 w-10 shimmer rounded" />
            </div>
          </div>

          {/* Boutons CTA */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="h-[42px] w-full sm:w-48 shimmer rounded-full" />
            <div className="h-[42px] w-full sm:w-44 shimmer rounded-full" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .shimmer {
          background: linear-gradient(
            90deg,
            rgba(15, 23, 42, 0.06) 0%,
            rgba(15, 23, 42, 0.12) 50%,
            rgba(15, 23, 42, 0.06) 100%
          );
          background-size: 200% 100%;
          animation: shimmer 1.6s ease-in-out infinite;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .shimmer { animation: none; }
        }
      `}</style>
    </div>
  );
}