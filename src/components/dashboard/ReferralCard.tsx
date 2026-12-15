'use client';

import { useState, useEffect } from 'react';
import { Copy, Check, Users, Link2, KeyRound } from 'lucide-react';

interface ReferralCardProps {
  code: string | null;
  count: number;
}

export function ReferralCard({ code, count }: ReferralCardProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  
  // On initialise avec une chaîne vide pour correspondre au rendu serveur
  const [referralUrl, setReferralUrl] = useState('');

  // On construit l'URL uniquement côté client après le montage
  useEffect(() => {
    if (code) {
      setReferralUrl(`${window.location.origin}/signup?ref=${code}`);
    }
  }, [code]);

  const handleCopyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      /* silencieux */
    }
  };

  const handleCopyLink = async () => {
    if (!referralUrl) return;
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      /* silencieux */
    }
  };

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:rounded-2xl sm:p-5">
      <div className="flex items-start gap-2.5 sm:gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#F4511E] sm:h-10 sm:w-10">
          <Users className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[13px] font-semibold text-[#050A2B] sm:text-sm">
            Programme de parrainage
          </h2>
          <p className="mt-0.5 text-[11px] text-[#475569] sm:mt-1 sm:text-xs">
            Invitez vos proches et gagnez des crédits bonus dès leur premier paiement.
          </p>

          {code ? (
            <>
              {/* OPTION 1 — CODE SEUL */}
              <div className="mt-3 sm:mt-4">
                <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-[#475569] sm:text-[11px]">
                  <KeyRound className="h-3 w-3" />
                  Votre code
                </p>
                <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2 sm:px-3">
                  <span className="flex-1 truncate font-mono text-[13px] font-bold tracking-widest text-[#050A2B] sm:text-sm">
                    {code}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    aria-label="Copier le code de parrainage"
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-[#1a1a1a] sm:px-3 sm:text-[11px]"
                    style={{ backgroundColor: '#000000' }}
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3 w-3" /> Copié
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copier
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* OPTION 2 — LIEN COMPLET */}
              <div className="mt-3">
                <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-[#475569] sm:text-[11px]">
                  <Link2 className="h-3 w-3" />
                  Votre lien d&apos;invitation
                </p>
                <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2 sm:px-3">
                  <span className="flex-1 truncate font-mono text-[10.5px] text-[#475569] sm:text-[11.5px]">
                    {referralUrl || 'Chargement du lien...'}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    disabled={!referralUrl}
                    aria-label="Copier le lien d'invitation"
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-[#1a1a1a] sm:px-3 sm:text-[11px] disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: '#000000' }}
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3 w-3" /> Copié
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copier
                      </>
                    )}
                  </button>
                </div>
              </div>

              <p className="mt-3 text-[10px] text-[#475569] sm:text-[11px]">
                <span className="font-semibold text-[#050A2B]">{count}</span>{' '}
                {count === 1 ? 'filleul inscrit' : 'filleuls inscrits'}
              </p>
            </>
          ) : (
            <p className="mt-3 text-[10px] italic text-[#475569] sm:text-[11px]">
              Votre code de parrainage apparaîtra ici après votre première activité.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}