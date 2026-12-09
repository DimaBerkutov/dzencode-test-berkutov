import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement } from 'react';

import type { Locale } from '@/i18n/config';
import en from '@/messages/en.json';
import ru from '@/messages/ru.json';

const MESSAGES = { en, ru };

export function renderWithIntl(element: ReactElement, locale: Locale = 'en') {
  return render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]}>
      {element}
    </NextIntlClientProvider>,
  );
}
