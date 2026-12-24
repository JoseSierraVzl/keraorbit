import type { Dictionary, Locale } from '../types/i18n';
import { en } from './en';
import { es } from './es';

const DICTIONARIES: Record<Locale, Dictionary> = { en, es };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (targetLocale === 'es') {
    if (normalized === '/privacy') return '/es/privacidad/';
    if (normalized === '/terms') return '/es/terminos/';
    if (normalized.startsWith('/es')) return `${normalized}/`;
    return '/es/';
  }

  if (normalized === '/es/privacidad') return '/privacy/';
  if (normalized === '/es/terminos') return '/terms/';
  if (normalized === '/es') return '/';
  const rest = normalized.replace(/^\/es/, '') || '/';
  return rest === '/' ? '/' : `${rest}/`;
}
