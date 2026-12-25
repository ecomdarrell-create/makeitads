'use client'; // ✅ AJOUTÉ : nécessaire pour styled-jsx

export function CreditCenterSkeleton() {
  return (
    <div
      className="rounded-[20px] border border-gray-200 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
    >
      {/* Header skeleton */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg shimmer" />
          <div className="h-4 w-16 shimmer rounded" />
        </div>
      </div>

      {/* StatRing + texte skeleton */}
      <div className="mb-4 flex flex-col items-center">
        <div className="h-[100px] w-[100px] rounded-full shimmer" />
        <div className="mt-3 h-3 w-48 shimmer rounded" />
      </div>

      {/* Bloc statistiques skeleton */}
      <div className="mb-4 space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-3">
        {/* Diagnostics Flash */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 shimmer rounded-full" />
            <div className="h-3 w-24 shimmer rounded" />
          </div>
          <div className="h-3 w-20 shimmer rounded" />
        </div>
        {/* Stratégies Complètes */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 shimmer rounded-full" />
            <div className="h-3 w-28 shimmer rounded" />
          </div>
          <div className="h-3 w-20 shimmer rounded" />
        </div>
        {/* Séparateur + Total */}
        <div className="border-t border-gray-200 pt-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-3 shimmer rounded-full" />
              <div className="h-3 w-24 shimmer rounded" />
            </div>
            <div className="h-3 w-16 shimmer rounded" />
          </div>
        </div>
      </div>

      {/* Bouton skeleton */}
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