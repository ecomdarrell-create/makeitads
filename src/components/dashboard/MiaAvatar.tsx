'use client';

import Image from 'next/image';

interface MiaAvatarProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function MiaAvatar({ src, alt = "MIA, assistante MakeItAds", className = "" }: MiaAvatarProps) {
  // Si aucune image n'est fournie, on affiche un espace réservé élégant et équilibré
  if (!src) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#EEF2FF] to-[#F5F3FF] ${className}`}>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6366F1] blur-3xl" />
        </div>
        {/* Espace réservé propre, sans texte ni cadre dashed */}
      </div>
    );
  }

  // Si une image est fournie, on l'affiche en respectant les proportions et la transparence
  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={400}
        height={400}
        className="h-full w-full object-contain drop-shadow-sm"
        priority
      />
    </div>
  );
}