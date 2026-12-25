'use client';

interface BrandLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Petit loader de marque MakeItAds pour les actions rapides (boutons, modales, etc.)
 * Remplace les spinners génériques par un design premium orange.
 */
export function BrandLoader({ size = 'sm', className = '' }: BrandLoaderProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-8 w-8',
  };

  return (
    <svg
      className={`animate-spin ${sizeClasses[size]} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      {/* Cercle de fond subtil */}
      <circle
        className="opacity-20"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      {/* Arc orange animé (signature MakeItAds) */}
      <path
        className="text-[#F4511E]"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
      />
    </svg>
  );
}