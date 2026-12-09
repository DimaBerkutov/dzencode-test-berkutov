import { DEFAULT_LOCALE, LOCALES } from '@/i18n/config';
import { createSlug } from '@/lib/slug';
import type { LocalizedText } from '@/types/localizedText';

export function createLocalizedText(value: string): LocalizedText {
  return Object.fromEntries(LOCALES.map((locale) => [locale, value])) as LocalizedText;
}

export function getTextSlug(text: LocalizedText): string {
  return createSlug(text[DEFAULT_LOCALE]);
}
