'use server';

import { cookies } from 'next/headers';

import { createCookieOptions } from '@/lib/server/cookies';

import { isLocale, LOCALE_COOKIE } from './config';

const ONE_YEAR = 60 * 60 * 24 * 365;

export async function setLocale(locale: string) {
  if (!isLocale(locale)) return;

  (await cookies()).set(LOCALE_COOKIE, locale, createCookieOptions(ONE_YEAR));
}
