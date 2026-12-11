import Link from 'next/link';
import { Mail, MessageCircle, HelpCircle } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';

export default function GlobalFooter() {
  const slogan = 'La plateforme N°1 pour automatiser votre acquisition client en Afrique.';

  return (
    <footer className="pt-9 pb-7 px-4 sm:px-6 sm:pt-10 sm:pb-8" style={{ backgroundColor: "var(--ml-bg)" }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-7 sm:gap-8 mb-8">
        <div className="col-span-1">
          <Link href="/" className="text-[15px] font-semibold text-[var(--ml-navy)] tracking-tight sm:text-base">
            MakeIt<span style={{ color: "var(--ml-orange)" }}>Ads</span>
          </Link>
          <p className="text-[10.5px] mt-2 leading-relaxed max-w-[240px] sm:text-[11px]" style={{ color: "var(--ml-navy-60)" }}>
            {slogan}
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="https://www.facebook.com/share/18Yyo6pAvA/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook MakeItAds" className="transition-colors hover:text-[var(--ml-orange)]" style={{ color: "var(--ml-navy-60)" }}>
              <SiFacebook size={16} />
            </a>
            <a href="https://www.instagram.com/makeitads_26?knvt=Y2s2cHVnNXNlcnF2&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram MakeItAds" className="transition-colors hover:text-[var(--ml-orange)]" style={{ color: "var(--ml-navy-60)" }}>
              <SiInstagram size={16} />
            </a>
            <a href="https://x.com/makeitads?s=11" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter) MakeItAds" className="transition-colors hover:text-[var(--ml-orange)]" style={{ color: "var(--ml-navy-60)" }}>
              <SiX size={15} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--ml-navy)] mb-2.5 sm:text-[11px] sm:mb-3">Navigation</h4>
          <ul className="space-y-1.5 text-[11.5px] sm:space-y-2 sm:text-[12px]" style={{ color: "var(--ml-navy-60)" }}>
            <li><Link href="/#how-it-works" className="transition-colors hover:text-[var(--ml-orange)]">Comment ça marche</Link></li>
            <li><Link href="/#pricing" className="transition-colors hover:text-[var(--ml-orange)]">Tarifs</Link></li>
            <li><Link href="/insights" className="transition-colors hover:text-[var(--ml-orange)]">À la une</Link></li>
            <li><Link href="/dashboard" className="transition-colors hover:text-[var(--ml-orange)]">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--ml-navy)] mb-2.5 sm:text-[11px] sm:mb-3">Légal</h4>
          <ul className="space-y-1.5 text-[11.5px] sm:space-y-2 sm:text-[12px]" style={{ color: "var(--ml-navy-60)" }}>
            <li><Link href="/privacy" className="transition-colors hover:text-[var(--ml-orange)]">Confidentialité</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-[var(--ml-orange)]">Conditions d&apos;utilisation</Link></li>
            <li><Link href="/cookies" className="transition-colors hover:text-[var(--ml-orange)]">Cookies</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-[var(--ml-navy)] mb-2.5 sm:text-[11px] sm:mb-3">Contact &amp; aide</h4>
          <ul className="space-y-1.5 text-[11.5px] sm:space-y-2 sm:text-[12px]" style={{ color: "var(--ml-navy-60)" }}>
            <li>
              <a href="mailto:support@makeitads.pro" className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ml-orange)] sm:gap-2">
                <Mail className="h-3 w-3 shrink-0 opacity-80 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
                <span>support@makeitads.pro</span>
              </a>
            </li>
            <li>
              <Link href="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ml-orange)] sm:gap-2">
                <MessageCircle className="h-3 w-3 shrink-0 opacity-80 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
                <span>Formulaire de contact</span>
              </Link>
            </li>
            <li>
              <Link href="/dashboard/resources" className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ml-orange)] sm:gap-2">
                <HelpCircle className="h-3 w-3 shrink-0 opacity-80 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
                <span>Centre d&apos;aide</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-5 text-center sm:pt-6">
        <p className="text-[9.5px] sm:text-[10px]" style={{ color: "var(--ml-navy-60)" }}>
          © {new Date().getFullYear()} MakeItAds. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}