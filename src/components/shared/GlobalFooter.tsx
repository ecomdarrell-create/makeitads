import Link from 'next/link';
import { Mail, MessageCircle, HelpCircle } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';

export default function GlobalFooter() {
  const slogan = 'La plateforme N°1 pour automatiser votre acquisition client en Afrique.';

  return (
    // ✅ Fond forcé en #050A2B partout, avec espace en bas sur mobile pour éviter le chevauchement avec la MobileNav
    <footer className="pt-9 pb-20 md:pb-8 px-4 sm:px-6 sm:pt-10 bg-[#050A2B] border-t border-white/10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-7 sm:gap-8 mb-8">
        <div className="col-span-1">
          <Link href="/" className="text-[15px] font-semibold text-white tracking-tight sm:text-base">
            MakeIt<span className="text-[#F4511E]">Ads</span>
          </Link>
          <p className="text-[10.5px] mt-2 leading-relaxed max-w-[240px] sm:text-[11px] text-[#AEB8D4]">
            {slogan}
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a href="https://www.facebook.com/share/18Yyo6pAvA/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook MakeItAds" className="transition-colors hover:text-[#F4511E] text-[#AEB8D4]">
              <SiFacebook size={16} />
            </a>
            <a href="https://www.instagram.com/makeitads_26?knvt=Y2s2cHVnNXNlcnF2&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram MakeItAds" className="transition-colors hover:text-[#F4511E] text-[#AEB8D4]">
              <SiInstagram size={16} />
            </a>
            <a href="https://x.com/makeitads?s=11" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter) MakeItAds" className="transition-colors hover:text-[#F4511E] text-[#AEB8D4]">
              <SiX size={15} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-white mb-2.5 sm:text-[11px] sm:mb-3">Navigation</h4>
          <ul className="space-y-1.5 text-[11.5px] sm:space-y-2 sm:text-[12px] text-[#AEB8D4]">
            <li><Link href="/#how-it-works" className="transition-colors hover:text-[#F4511E]">Comment ça marche</Link></li>
            <li><Link href="/#pricing" className="transition-colors hover:text-[#F4511E]">Tarifs</Link></li>
            <li><Link href="/insights" className="transition-colors hover:text-[#F4511E]">À la une</Link></li>
            <li><Link href="/dashboard" className="transition-colors hover:text-[#F4511E]">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-white mb-2.5 sm:text-[11px] sm:mb-3">Légal</h4>
          <ul className="space-y-1.5 text-[11.5px] sm:space-y-2 sm:text-[12px] text-[#AEB8D4]">
            <li><Link href="/privacy" className="transition-colors hover:text-[#F4511E]">Confidentialité</Link></li>
            <li><Link href="/terms" className="transition-colors hover:text-[#F4511E]">Conditions d&apos;utilisation</Link></li>
            <li><Link href="/cookies" className="transition-colors hover:text-[#F4511E]">Cookies</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-white mb-2.5 sm:text-[11px] sm:mb-3">Contact &amp; aide</h4>
          <ul className="space-y-1.5 text-[11.5px] sm:space-y-2 sm:text-[12px] text-[#AEB8D4]">
            <li>
              <a href="mailto:support@makeitads.pro" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4511E] sm:gap-2">
                <Mail className="h-3 w-3 shrink-0 opacity-80 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
                <span>support@makeitads.pro</span>
              </a>
            </li>
            <li>
              <Link href="/contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4511E] sm:gap-2">
                <MessageCircle className="h-3 w-3 shrink-0 opacity-80 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
                <span>Formulaire de contact</span>
              </Link>
            </li>
            <li>
              <Link href="/dashboard/resources" className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F4511E] sm:gap-2">
                <HelpCircle className="h-3 w-3 shrink-0 opacity-80 sm:h-3.5 sm:w-3.5" strokeWidth={1.9} />
                <span>Centre d&apos;aide</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-5 text-center sm:pt-6">
        <p className="text-[9.5px] sm:text-[10px] text-[#8A94A6]">
          © {new Date().getFullYear()} MakeItAds. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}