'use client';

export function MiaWelcomeCardSkeleton() {
  return (
    <div
      className="relative overflow-hidden rounded-[20px] border p-5 sm:p-6 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
      style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.08)' }}
    >
      {/* Halo orange subtil (décoratif) */}
      <div
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: 'rgba(244, 81, 30, 0.10)' }}
      />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
        {/* Avatar MIA skeleton */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-xl opacity-50"
              style={{ backgroundColor: 'rgba(244, 81, 30, 0.15)' }}
            />
            <div className="relative h-32 w-32 sm:h-40 sm:w-40 rounded-full shimmer" />
          </div>
        </div>

        {/* Contenu textuel skeleton */}
        <div className="flex-1 space-y-3">
          <div className="h-6 w-3/4 shimmer rounded mx-auto md:mx-0" />
          <div className="space-y-2">
            <div className="h-3 w-full shimmer rounded mx-auto md:mx-0" />
            <div className="h-3 w-5/6 shimmer rounded mx-auto md:mx-0" />
          </div>

          {/* Liste des capacités skeleton (grille 2x2) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 max-w-lg mx-auto md:mx-0">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="h-4 w-4 mt-0.5 shrink-0 rounded-full shimmer" />
                <div className="h-4 flex-1 shimmer rounded" />
              </div>
            ))}
          </div>

          {/* Bouton CTA skeleton */}
          <div className="h-[42px] w-64 shimmer rounded-full mx-auto md:mx-0" />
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