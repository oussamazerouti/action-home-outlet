import { Currency, Language } from '../types';

const RATES: Record<Currency, number> = {
  DZD: 1,
  EUR: 0.0068,
  USD: 0.0074,
};

export function formatPrice(amountDzd: number, currency: Currency, lang: Language): string {
  const converted = amountDzd * RATES[currency];

  if (currency === 'DZD') {
    const formatted = Math.round(converted).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US');
    return lang === 'ar' ? `${formatted} دج` : `${formatted} DZD`;
  }

  if (currency === 'EUR') {
    return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(converted);
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);
}
