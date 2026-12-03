'use client';

import { useEffect, useRef } from 'react';

interface ArticleContentProps {
  html: string;
  generateLink: string;
}

export function ArticleContent({ html, generateLink }: ArticleContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      // Intercepte tous les liens <a> à l'intérieur du contenu de l'article
      const links = contentRef.current.querySelectorAll('a');
      links.forEach((link) => {
        // Force le lien à pointer vers la page de génération (ou d'inscription avec redirection)
        link.setAttribute('href', generateLink);
        // Supprime target="_blank" pour garder l'utilisateur dans le même onglet (meilleure conversion)
        link.removeAttribute('target');
      });
    }
  }, [html, generateLink]);

  return (
    <div 
      ref={contentRef}
      className="article-content" 
      dangerouslySetInnerHTML={{ __html: html }} 
    />
  );
}