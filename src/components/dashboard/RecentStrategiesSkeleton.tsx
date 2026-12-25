'use client'; // ✅ AJOUTÉ : nécessaire pour styled-jsx

export function RecentStrategiesSkeleton() {
  return (
    <div
      className="rounded-[20px] border shadow-[0_8px_32px_rgba(0,0,0,0.12)] overflow-hidden"
      style={{ backgroundColor: '#FFFFFF', borderColor: 'rgba(5, 10, 43, 0.08)' }}
    >
      {/* Header skeleton */}
      <div
        className="px-4 py-3 sm:px-5 sm:py-4 border-b flex items-center justify-between"
        style={{ borderColor: 'rgba(5, 10, 43, 0.08)' }}
      >
        <div className="h-4 w-32 shimmer rounded" />
        <div className="h-7 w-20 shimmer rounded-full" />
      </div>

      {/* Liste des stratégies skeleton */}
      <div className="divide-y" style={{ borderColor: 'rgba(5, 10, 43, 0.08)' }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0 space-y-2">
                <div className="h-4 w-3/4 shimmer rounded" />
                <div className="flex items-center gap-2">
                  <div className="h-5 w-16 shimmer rounded-full" />
                  <div className="h-4 w-20 shimmer rounded" />
                </div>
              </div>
              <div className="text-right flex-shrink-0 space-y-1.5">
                <div className="h-4 w-16 shimmer rounded ml-auto" />
                <div className="h-3 w-12 shimmer rounded ml-auto" />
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