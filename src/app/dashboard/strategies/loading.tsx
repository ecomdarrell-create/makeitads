'use client'; // ✅ AJOUTÉ : nécessaire pour styled-jsx

export default function StrategiesLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-6">
      {/* BackButton placeholder */}
      <div className="h-5 w-40 shimmer rounded mb-5" />

      {/* Titre + description */}
      <div className="mb-5">
        <div className="h-6 w-48 shimmer rounded mb-2" />
        <div className="h-3 w-80 shimmer rounded" />
      </div>

      {/* Filtres (tabs) */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-9 w-28 shrink-0 shimmer rounded-full" />
        ))}
      </div>

      {/* Liste des stratégies */}
      <div className="space-y-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-[var(--dash-card-border)] bg-[var(--dash-card-bg)] p-4 sm:p-5 shadow-[var(--shadow-card)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="h-12 w-12 shrink-0 rounded-xl shimmer" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 shimmer rounded" />
                <div className="flex flex-wrap gap-2">
                  <div className="h-5 w-20 shimmer rounded-full" />
                  <div className="h-5 w-24 shimmer rounded-full" />
                  <div className="h-5 w-16 shimmer rounded-full" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-20 shimmer rounded-full" />
                <div className="h-9 w-9 shimmer rounded-full" />
              </div>
            </div>
          </div>
        ))}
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