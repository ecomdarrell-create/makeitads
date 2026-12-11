'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  href?: string;
  label?: string;
}

export function BackButton({ href, label = 'Retour' }: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm transition-colors mb-3"
      style={{ 
        borderColor: "var(--ml-border)", 
        backgroundColor: "var(--ml-surface)",
        color: "var(--ml-navy)"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--ml-orange)";
        e.currentTarget.style.color = "var(--ml-orange)";
        e.currentTarget.style.backgroundColor = "var(--ml-orange-tint)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--ml-border)";
        e.currentTarget.style.color = "var(--ml-navy)";
        e.currentTarget.style.backgroundColor = "var(--ml-surface)";
      }}
    >
      <ArrowLeft className="w-4 h-4" />
    </button>
  );
}