'use client';

import { FormEvent, useState } from 'react';
import { Check, Save } from 'lucide-react';
import { BrandLoader } from '@/components/ui/BrandLoader'; // ✅ NOUVEL IMPORT

interface SettingsProfileFormProps {
  firstName: string;
  lastName: string;
  phone: string;
  currency: string;
}

export function SettingsProfileForm({
  firstName,
  lastName,
  phone,
  currency,
}: SettingsProfileFormProps) {
  const [form, setForm] = useState({
    firstName,
    lastName,
    phone: phone || '',
    currency: currency || 'XOF',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    setIsError(false);

    try {
      const response = await fetch('/api/profile/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Échec de l’enregistrement.');

      setMessage('Profil enregistré avec succès.');
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : 'Échec de l’enregistrement.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'min-h-10 w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[13px] text-[#050A2B] outline-none transition-all focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 placeholder:text-[#475569] sm:min-h-11 sm:text-sm';
  
  const labelClass = 'mb-1.5 block text-[11px] font-medium text-[#475569] sm:text-xs';

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <div>
          <label htmlFor="profile-first-name" className={labelClass}>
            Prénom
          </label>
          <input
            id="profile-first-name"
            required
            maxLength={80}
            value={form.firstName}
            onChange={(event) => setForm({ ...form, firstName: event.target.value })}
            className={inputClass}
            placeholder="Jean"
          />
        </div>
        <div>
          <label htmlFor="profile-last-name" className={labelClass}>
            Nom
          </label>
          <input
            id="profile-last-name"
            maxLength={80}
            value={form.lastName}
            onChange={(event) => setForm({ ...form, lastName: event.target.value })}
            className={inputClass}
            placeholder="Dupont"
          />
        </div>
      </div>

      <div>
        <label htmlFor="profile-phone" className={labelClass}>
          Téléphone
        </label>
        <input
          id="profile-phone"
          type="tel"
          maxLength={20}
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
          className={inputClass}
          placeholder="+237 6XX XX XX XX"
        />
        <p className="mt-1.5 text-[10px] leading-relaxed text-[#475569] sm:text-[11px]">
          Utilisé uniquement pour les informations importantes liées à votre compte.
        </p>
      </div>

      <div>
        <label htmlFor="profile-currency" className={labelClass}>
          Devise de facturation
        </label>
        <select
          id="profile-currency"
          value={form.currency}
          onChange={(event) => setForm({ ...form, currency: event.target.value })}
          className={`${inputClass} cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23475569%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-[right_12px_center] bg-no-repeat pr-8`}
        >
          <option value="XAF">Franc CFA CEMAC (XAF)</option>
          <option value="XOF">Franc CFA UEMOA (XOF)</option>
          <option value="EUR">Euro (EUR)</option>
          <option value="USD">Dollar US (USD)</option>
        </select>
        <p className="mt-1.5 text-[10px] leading-relaxed text-[#475569] sm:text-[11px]">
          Cette devise sera utilisée pour afficher les prix, les crédits et les factures dans votre espace.
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
        <p
          aria-live="polite"
          className={`text-[11px] font-medium sm:text-xs ${
            isError ? 'text-red-600' : 'text-emerald-600'
          }`}
        >
          {message}
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-[#F4511E] px-5 text-[11px] font-semibold text-white shadow-sm transition-all hover:bg-[#d93a10] hover:shadow-md active:scale-[0.98] disabled:cursor-wait disabled:opacity-80 sm:min-h-11 sm:w-auto sm:text-xs"
        >
          {/* ✅ REMPLACEMENT DU LOADER GÉNÉRIQUE PAR LE BRAND LOADER */}
          {loading ? (
            <BrandLoader size="sm" className="text-white" /> 
          ) : message && !isError ? (
            <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          ) : (
            <Save className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          )}
          {loading ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </div>
    </form>
  );
}