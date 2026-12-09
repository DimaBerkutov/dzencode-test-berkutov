import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import NotFound from '@/components/NotFound/NotFound';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('notFound.title') };
}

export default function NotFoundPage() {
  return <NotFound />;
}
