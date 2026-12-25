'use client'; // ✅ AJOUTÉ : nécessaire pour styled-jsx

export default function DashboardLoading() {
  return (
    <div className="px-4 py-6 space-y-6 sm:px-6 sm:py-8 sm:space-y-8 max-w-7xl mx-auto">
      {/* BackButton placeholder */}
      <div className="hidden sm:block">
        <div className="h-5 w-32 shimmer rounded" />
      </div>

      {/* WelcomeHero skeleton */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--dash-card-border)] bg-[var(--dash-card-bg)] p-6 sm:p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full shimmer" />
            <div className="space-y-2">
              <div className="h-5 w-40 shimmer rounded" />
              <div className="h-3 w-56 shimmer rounded" />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="h-10 w-28 shimmer rounded-full" />
            <div className="h-10 w-28 shimmer rounded-full" />
          </div>
        </div>
      </div>

      {/* MiaWelcomeCard skeleton */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--dash-card-border)] bg-[var(--dash-card-bg)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl shimmer" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-48 shimmer rounded" />
            <div className="h-3 w-full shimmer rounded" />
            <div className="h-3 w-3/4 shimmer rounded" />
          </div>
        </div>
      </div>

      {/* Grid principale */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* RecentStrategies skeleton (2/3) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-[var(--dash-card-border)] bg-[var(--dash-card-bg)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between mb-5">
              <div className="h-5 w-40 shimmer rounded" />
              <div className="h-8 w-24 shimmer rounded-full" />
            </div>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl border border-[var(--dash-card-border)]">
                  <div className="h-10 w-10 rounded-lg shimmer" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-4 w-3/4 shimmer rounded" />
                    <div className="h-3 w-1/2 shimmer rounded" />
                  </div>
                  <div className="h-6 w-16 shimmer rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CreditCenter + HealthScore skeleton (1/3) */}
        <div className="space-y-6">
          {/* CreditCenter */}
          <div className="rounded-2xl border border-[var(--dash-card-border)] bg-[var(--dash-card-bg)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-5 w-32 shimmer rounded" />
                <div className="h-6 w-20 shimmer rounded-full" />
              </div>
              <div className="h-3 w-full shimmer rounded-full" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 shimmer rounded-xl" />
                <div className="h-16 shimmer rounded-xl" />
              </div>
            </div>
          </div>

          {/* HealthScore */}
          <div className="rounded-2xl border border-[var(--dash-card-border)] bg-[var(--dash-card-bg)] p-5 sm:p-6 shadow-[var(--shadow-card)]">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="h-24 w-24 rounded-full shimmer" />
              <div className="h-4 w-32 shimmer rounded" />
              <div className="h-3 w-48 shimmer rounded" />
            </div>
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