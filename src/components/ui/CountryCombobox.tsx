'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Check, ChevronDown, X } from 'lucide-react';

export interface CountryInfo {
  code: string;
  name: string;
  nameEn?: string;
}

// Liste complète des pays (recherche FR/EN supportée)
const COUNTRIES: CountryInfo[] = [
  { code: 'af', name: 'Afghanistan', nameEn: 'Afghanistan' },
  { code: 'za', name: 'Afrique du Sud', nameEn: 'South Africa' },
  { code: 'al', name: 'Albanie', nameEn: 'Albania' },
  { code: 'dz', name: 'Algérie', nameEn: 'Algeria' },
  { code: 'de', name: 'Allemagne', nameEn: 'Germany' },
  { code: 'ad', name: 'Andorre', nameEn: 'Andorra' },
  { code: 'ao', name: 'Angola', nameEn: 'Angola' },
  { code: 'ag', name: 'Antigua-et-Barbuda', nameEn: 'Antigua and Barbuda' },
  { code: 'sa', name: 'Arabie saoudite', nameEn: 'Saudi Arabia' },
  { code: 'ar', name: 'Argentine', nameEn: 'Argentina' },
  { code: 'am', name: 'Arménie', nameEn: 'Armenia' },
  { code: 'au', name: 'Australie', nameEn: 'Australia' },
  { code: 'at', name: 'Autriche', nameEn: 'Austria' },
  { code: 'az', name: 'Azerbaïdjan', nameEn: 'Azerbaijan' },
  { code: 'bs', name: 'Bahamas', nameEn: 'Bahamas' },
  { code: 'bh', name: 'Bahreïn', nameEn: 'Bahrain' },
  { code: 'bd', name: 'Bangladesh', nameEn: 'Bangladesh' },
  { code: 'bb', name: 'Barbade', nameEn: 'Barbados' },
  { code: 'be', name: 'Belgique', nameEn: 'Belgium' },
  { code: 'bz', name: 'Belize', nameEn: 'Belize' },
  { code: 'bj', name: 'Bénin', nameEn: 'Benin' },
  { code: 'bt', name: 'Bhoutan', nameEn: 'Bhutan' },
  { code: 'by', name: 'Biélorussie', nameEn: 'Belarus' },
  { code: 'mm', name: 'Birmanie', nameEn: 'Myanmar' },
  { code: 'bo', name: 'Bolivie', nameEn: 'Bolivia' },
  { code: 'ba', name: 'Bosnie-Herzégovine', nameEn: 'Bosnia and Herzegovina' },
  { code: 'bw', name: 'Botswana', nameEn: 'Botswana' },
  { code: 'br', name: 'Brésil', nameEn: 'Brazil' },
  { code: 'bn', name: 'Brunei', nameEn: 'Brunei' },
  { code: 'bg', name: 'Bulgarie', nameEn: 'Bulgaria' },
  { code: 'bf', name: 'Burkina Faso', nameEn: 'Burkina Faso' },
  { code: 'bi', name: 'Burundi', nameEn: 'Burundi' },
  { code: 'kh', name: 'Cambodge', nameEn: 'Cambodia' },
  { code: 'cm', name: 'Cameroun', nameEn: 'Cameroon' },
  { code: 'ca', name: 'Canada', nameEn: 'Canada' },
  { code: 'cv', name: 'Cap-Vert', nameEn: 'Cape Verde' },
  { code: 'cf', name: 'République centrafricaine', nameEn: 'Central African Republic' },
  { code: 'cl', name: 'Chili', nameEn: 'Chile' },
  { code: 'cn', name: 'Chine', nameEn: 'China' },
  { code: 'cy', name: 'Chypre', nameEn: 'Cyprus' },
  { code: 'co', name: 'Colombie', nameEn: 'Colombia' },
  { code: 'km', name: 'Comores', nameEn: 'Comoros' },
  { code: 'cg', name: 'République du Congo', nameEn: 'Republic of the Congo' },
  { code: 'cd', name: 'République démocratique du Congo', nameEn: 'Democratic Republic of the Congo' },
  { code: 'kr', name: 'Corée du Sud', nameEn: 'South Korea' },
  { code: 'kp', name: 'Corée du Nord', nameEn: 'North Korea' },
  { code: 'cr', name: 'Costa Rica', nameEn: 'Costa Rica' },
  { code: 'ci', name: 'Côte d\'Ivoire', nameEn: 'Ivory Coast' },
  { code: 'hr', name: 'Croatie', nameEn: 'Croatia' },
  { code: 'cu', name: 'Cuba', nameEn: 'Cuba' },
  { code: 'dk', name: 'Danemark', nameEn: 'Denmark' },
  { code: 'dj', name: 'Djibouti', nameEn: 'Djibouti' },
  { code: 'dm', name: 'Dominique', nameEn: 'Dominica' },
  { code: 'eg', name: 'Égypte', nameEn: 'Egypt' },
  { code: 'ae', name: 'Émirats arabes unis', nameEn: 'United Arab Emirates' },
  { code: 'ec', name: 'Équateur', nameEn: 'Ecuador' },
  { code: 'er', name: 'Érythrée', nameEn: 'Eritrea' },
  { code: 'es', name: 'Espagne', nameEn: 'Spain' },
  { code: 'ee', name: 'Estonie', nameEn: 'Estonia' },
  { code: 'sz', name: 'Eswatini', nameEn: 'Eswatini' },
  { code: 'us', name: 'États-Unis', nameEn: 'United States' },
  { code: 'et', name: 'Éthiopie', nameEn: 'Ethiopia' },
  { code: 'fj', name: 'Fidji', nameEn: 'Fiji' },
  { code: 'fi', name: 'Finlande', nameEn: 'Finland' },
  { code: 'fr', name: 'France', nameEn: 'France' },
  { code: 'ga', name: 'Gabon', nameEn: 'Gabon' },
  { code: 'gm', name: 'Gambie', nameEn: 'Gambia' },
  { code: 'ge', name: 'Géorgie', nameEn: 'Georgia' },
  { code: 'gh', name: 'Ghana', nameEn: 'Ghana' },
  { code: 'gr', name: 'Grèce', nameEn: 'Greece' },
  { code: 'gd', name: 'Grenade', nameEn: 'Grenada' },
  { code: 'gt', name: 'Guatemala', nameEn: 'Guatemala' },
  { code: 'gn', name: 'Guinée', nameEn: 'Guinea' },
  { code: 'gw', name: 'Guinée-Bissau', nameEn: 'Guinea-Bissau' },
  { code: 'gq', name: 'Guinée équatoriale', nameEn: 'Equatorial Guinea' },
  { code: 'gy', name: 'Guyana', nameEn: 'Guyana' },
  { code: 'ht', name: 'Haïti', nameEn: 'Haiti' },
  { code: 'hn', name: 'Honduras', nameEn: 'Honduras' },
  { code: 'hu', name: 'Hongrie', nameEn: 'Hungary' },
  { code: 'in', name: 'Inde', nameEn: 'India' },
  { code: 'id', name: 'Indonésie', nameEn: 'Indonesia' },
  { code: 'iq', name: 'Irak', nameEn: 'Iraq' },
  { code: 'ir', name: 'Iran', nameEn: 'Iran' },
  { code: 'ie', name: 'Irlande', nameEn: 'Ireland' },
  { code: 'is', name: 'Islande', nameEn: 'Iceland' },
  { code: 'il', name: 'Israël', nameEn: 'Israel' },
  { code: 'it', name: 'Italie', nameEn: 'Italy' },
  { code: 'jm', name: 'Jamaïque', nameEn: 'Jamaica' },
  { code: 'jp', name: 'Japon', nameEn: 'Japan' },
  { code: 'jo', name: 'Jordanie', nameEn: 'Jordan' },
  { code: 'kz', name: 'Kazakhstan', nameEn: 'Kazakhstan' },
  { code: 'ke', name: 'Kenya', nameEn: 'Kenya' },
  { code: 'kg', name: 'Kirghizistan', nameEn: 'Kyrgyzstan' },
  { code: 'kw', name: 'Koweït', nameEn: 'Kuwait' },
  { code: 'la', name: 'Laos', nameEn: 'Laos' },
  { code: 'ls', name: 'Lesotho', nameEn: 'Lesotho' },
  { code: 'lv', name: 'Lettonie', nameEn: 'Latvia' },
  { code: 'lb', name: 'Liban', nameEn: 'Lebanon' },
  { code: 'lr', name: 'Liberia', nameEn: 'Liberia' },
  { code: 'ly', name: 'Libye', nameEn: 'Libya' },
  { code: 'li', name: 'Liechtenstein', nameEn: 'Liechtenstein' },
  { code: 'lt', name: 'Lituanie', nameEn: 'Lithuania' },
  { code: 'lu', name: 'Luxembourg', nameEn: 'Luxembourg' },
  { code: 'mk', name: 'Macédoine du Nord', nameEn: 'North Macedonia' },
  { code: 'mg', name: 'Madagascar', nameEn: 'Madagascar' },
  { code: 'my', name: 'Malaisie', nameEn: 'Malaysia' },
  { code: 'mw', name: 'Malawi', nameEn: 'Malawi' },
  { code: 'mv', name: 'Maldives', nameEn: 'Maldives' },
  { code: 'ml', name: 'Mali', nameEn: 'Mali' },
  { code: 'mt', name: 'Malte', nameEn: 'Malta' },
  { code: 'ma', name: 'Maroc', nameEn: 'Morocco' },
  { code: 'mu', name: 'Maurice', nameEn: 'Mauritius' },
  { code: 'mr', name: 'Mauritanie', nameEn: 'Mauritania' },
  { code: 'mx', name: 'Mexique', nameEn: 'Mexico' },
  { code: 'md', name: 'Moldavie', nameEn: 'Moldova' },
  { code: 'mc', name: 'Monaco', nameEn: 'Monaco' },
  { code: 'mn', name: 'Mongolie', nameEn: 'Mongolia' },
  { code: 'me', name: 'Monténégro', nameEn: 'Montenegro' },
  { code: 'mz', name: 'Mozambique', nameEn: 'Mozambique' },
  { code: 'na', name: 'Namibie', nameEn: 'Namibia' },
  { code: 'np', name: 'Népal', nameEn: 'Nepal' },
  { code: 'ni', name: 'Nicaragua', nameEn: 'Nicaragua' },
  { code: 'ne', name: 'Niger', nameEn: 'Niger' },
  { code: 'ng', name: 'Nigeria', nameEn: 'Nigeria' },
  { code: 'no', name: 'Norvège', nameEn: 'Norway' },
  { code: 'nz', name: 'Nouvelle-Zélande', nameEn: 'New Zealand' },
  { code: 'om', name: 'Oman', nameEn: 'Oman' },
  { code: 'ug', name: 'Ouganda', nameEn: 'Uganda' },
  { code: 'uz', name: 'Ouzbékistan', nameEn: 'Uzbekistan' },
  { code: 'pk', name: 'Pakistan', nameEn: 'Pakistan' },
  { code: 'pa', name: 'Panama', nameEn: 'Panama' },
  { code: 'pg', name: 'Papouasie-Nouvelle-Guinée', nameEn: 'Papua New Guinea' },
  { code: 'py', name: 'Paraguay', nameEn: 'Paraguay' },
  { code: 'nl', name: 'Pays-Bas', nameEn: 'Netherlands' },
  { code: 'pe', name: 'Pérou', nameEn: 'Peru' },
  { code: 'ph', name: 'Philippines', nameEn: 'Philippines' },
  { code: 'pl', name: 'Pologne', nameEn: 'Poland' },
  { code: 'pt', name: 'Portugal', nameEn: 'Portugal' },
  { code: 'qa', name: 'Qatar', nameEn: 'Qatar' },
  { code: 'ro', name: 'Roumanie', nameEn: 'Romania' },
  { code: 'gb', name: 'Royaume-Uni', nameEn: 'United Kingdom' },
  { code: 'ru', name: 'Russie', nameEn: 'Russia' },
  { code: 'rw', name: 'Rwanda', nameEn: 'Rwanda' },
  { code: 'ws', name: 'Samoa', nameEn: 'Samoa' },
  { code: 'st', name: 'Sao Tomé-et-Principe', nameEn: 'Sao Tome and Principe' },
  { code: 'sn', name: 'Sénégal', nameEn: 'Senegal' },
  { code: 'rs', name: 'Serbie', nameEn: 'Serbia' },
  { code: 'sc', name: 'Seychelles', nameEn: 'Seychelles' },
  { code: 'sl', name: 'Sierra Leone', nameEn: 'Sierra Leone' },
  { code: 'sg', name: 'Singapour', nameEn: 'Singapore' },
  { code: 'sk', name: 'Slovaquie', nameEn: 'Slovakia' },
  { code: 'si', name: 'Slovénie', nameEn: 'Slovenia' },
  { code: 'so', name: 'Somalie', nameEn: 'Somalia' },
  { code: 'sd', name: 'Soudan', nameEn: 'Sudan' },
  { code: 'ss', name: 'Soudan du Sud', nameEn: 'South Sudan' },
  { code: 'lk', name: 'Sri Lanka', nameEn: 'Sri Lanka' },
  { code: 'se', name: 'Suède', nameEn: 'Sweden' },
  { code: 'ch', name: 'Suisse', nameEn: 'Switzerland' },
  { code: 'sr', name: 'Suriname', nameEn: 'Suriname' },
  { code: 'sy', name: 'Syrie', nameEn: 'Syria' },
  { code: 'tj', name: 'Tadjikistan', nameEn: 'Tajikistan' },
  { code: 'tz', name: 'Tanzanie', nameEn: 'Tanzania' },
  { code: 'td', name: 'Tchad', nameEn: 'Chad' },
  { code: 'cz', name: 'Tchéquie', nameEn: 'Czechia' },
  { code: 'th', name: 'Thaïlande', nameEn: 'Thailand' },
  { code: 'tl', name: 'Timor oriental', nameEn: 'East Timor' },
  { code: 'tg', name: 'Togo', nameEn: 'Togo' },
  { code: 'tt', name: 'Trinité-et-Tobago', nameEn: 'Trinidad and Tobago' },
  { code: 'tn', name: 'Tunisie', nameEn: 'Tunisia' },
  { code: 'tm', name: 'Turkménistan', nameEn: 'Turkmenistan' },
  { code: 'tr', name: 'Turquie', nameEn: 'Turkey' },
  { code: 'tv', name: 'Tuvalu', nameEn: 'Tuvalu' },
  { code: 'ua', name: 'Ukraine', nameEn: 'Ukraine' },
  { code: 'uy', name: 'Uruguay', nameEn: 'Uruguay' },
  { code: 'vu', name: 'Vanuatu', nameEn: 'Vanuatu' },
  { code: 'va', name: 'Vatican', nameEn: 'Vatican City' },
  { code: 've', name: 'Venezuela', nameEn: 'Venezuela' },
  { code: 'vn', name: 'Viêt Nam', nameEn: 'Vietnam' },
  { code: 'ye', name: 'Yémen', nameEn: 'Yemen' },
  { code: 'zm', name: 'Zambie', nameEn: 'Zambia' },
  { code: 'zw', name: 'Zimbabwe', nameEn: 'Zimbabwe' },
];

interface CountryComboboxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function CountryCombobox({
  value,
  onChange,
  placeholder = 'Sélectionnez votre pays…',
}: CountryComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = value ? COUNTRIES.find((c) => c.code === value) : null;

  const filtered = useMemo(() => {
    if (!query.trim()) return COUNTRIES;
    const q = query.toLowerCase();
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.nameEn && c.nameEn.toLowerCase().includes(q)) ||
        c.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = (code: string) => {
    onChange(code);
    setOpen(false);
    setQuery('');
  };

  const getFlagUrl = (code: string) => {
    return `https://hatscripts.github.io/circle-flags/flags/${code}.svg`;
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        {selected ? (
          <span className="flex items-center gap-2.5 truncate">
            {/* ✅ DRAPEAU STRICTEMENT CIRCULAIRE */}
            <span className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-50 ring-1 ring-slate-200" style={{ width: 20, height: 20 }}>
              <img
                src={getFlagUrl(selected.code)}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className="h-full w-full rounded-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </span>
            <span className="font-medium text-slate-900 truncate">{selected.name}</span>
          </span>
        ) : (
          <span className="text-slate-400">{placeholder}</span>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 max-h-80 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un pays…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="max-h-64 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-xs text-slate-400">
                Aucun pays trouvé
              </p>
            ) : (
              filtered.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelect(c.code)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors hover:bg-slate-50 ${
                    value === c.code ? 'bg-[#6366F1]/10' : ''
                  }`}
                >
                  <span className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-50 ring-1 ring-slate-200" style={{ width: 20, height: 20 }}>
                    <img
                      src={getFlagUrl(c.code)}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </span>
                  <span className="flex-1 text-sm text-slate-900 truncate">
                    {c.name}
                  </span>
                  {value === c.code && (
                    <Check className="h-3.5 w-3.5 text-[#6366F1] shrink-0" />
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}