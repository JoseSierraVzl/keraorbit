import { describe, expect, it } from 'vitest';
import { getAlternatePath, getDictionary } from '../src/i18n';

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

function collectKeys(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) {
    return [`${prefix}[]`, ...(value[0] ? collectKeys(value[0], `${prefix}[]`) : [])];
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => {
      const next = prefix ? `${prefix}.${k}` : k;
      return [next, ...collectKeys(v, next)];
    });
  }
  return [];
}

describe('i18n dictionaries', () => {
  const en = getDictionary('en');
  const es = getDictionary('es');

  it('keeps matching structure between en and es', () => {
    expect(collectKeys(en)).toEqual(collectKeys(es));
  });

  it('contains zero exclamation marks in UI copy', () => {
    const allText = [...collectStrings(en), ...collectStrings(es)];
    for (const text of allText) {
      expect(text).not.toContain('!');
    }
  });

  it('exposes the 4 allowed service_interest values', () => {
    const enValues = en.contact.fields.serviceOptions.map((o) => o.value);
    const esValues = es.contact.fields.serviceOptions.map((o) => o.value);
    expect(enValues).toEqual(['web_seo', 'automatizaciones', 'redes_ia', 'otro']);
    expect(esValues).toEqual(['web_seo', 'automatizaciones', 'redes_ia', 'otro']);
  });

  it('resolves alternate locale paths accurately', () => {
    expect(getAlternatePath('/', 'es')).toBe('/es/');
    expect(getAlternatePath('/es', 'en')).toBe('/');
    expect(getAlternatePath('/es/', 'en')).toBe('/');
    expect(getAlternatePath('/privacy', 'es')).toBe('/es/privacidad/');
    expect(getAlternatePath('/es/privacidad', 'en')).toBe('/privacy/');
    expect(getAlternatePath('/terms', 'es')).toBe('/es/terminos/');
    expect(getAlternatePath('/es/terminos', 'en')).toBe('/terms/');
  });
});
