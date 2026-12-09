import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';

import Login from '@/components/Login/Login';
import { getSafeReturnPath, RETURN_PATH_COOKIE } from '@/lib/server/returnPath';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('login.title') };
}

export default async function LoginPage() {
  const returnPath = (await cookies()).get(RETURN_PATH_COOKIE)?.value;

  return <Login redirectTo={getSafeReturnPath(returnPath)} />;
}
