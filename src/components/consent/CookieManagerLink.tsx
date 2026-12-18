'use client';

import { Cookie } from 'lucide-react';
import { useConsent } from './ConsentProvider';

export function CookieManagerLink({
  className = '',
  label = 'Gérer mes cookies',
}: {
  className?: string;
  label?: string;
}) {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className={`inline-flex items-center gap-1.5 text-left transition-colors hover:text-[#F4511E] ${className}`}
    >
      <Cookie className="h-3.5 w-3.5 shrink-0" />
      {label}
    </button>
  );
}