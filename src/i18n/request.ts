import { cookies, headers } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';

import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE, type Locale } from './config';

async function resolveLocale(): Promise<Locale> {
  const cookieLocale = (await cookies()).get(LOCALE_COOKIE)?.value;

  if (isLocale(cookieLocale)) return cookieLocale;

  const acceptLanguage = (await headers()).get('accept-language') ?? '';
  const browserLocales = acceptLanguage.split(',').map((language) => language.trim().slice(0, 2).toLowerCase());

  return browserLocales.find(isLocale) ?? DEFAULT_LOCALE;
}

export default getRequestConfig(async () => {
  const locale = await resolveLocale();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
