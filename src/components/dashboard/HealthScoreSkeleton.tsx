'use client';

export function HealthScoreSkeleton() {
  return (
    <div className="rounded-[20px] border border-gray-200 bg-white p-4 sm:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
      {/* Titre */}
      <div className="mb-3">
        <div className="h-4 w-36 shimmer rounded" />
      </div>

      {/* Cercle + texte */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative h-20 w-20 shrink-0">
          <div className="h-20 w-20 rounded-full shimmer" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="h-5 w-8 shimmer rounded" />
            <div className="mt-1 h-3 w-6 shimmer rounded" />
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div className="h-3 w-full shimmer rounded" />
          <div className="h-3 w-4/5 shimmer rounded" />
        </div>
      </div>

      {/* Bouton */}
      <div className="h-[42px] w-full shimmer rounded-full" />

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