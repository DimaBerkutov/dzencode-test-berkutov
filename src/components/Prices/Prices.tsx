import { useLocale, useTranslations } from 'next-intl';

import { classNames } from '@/lib/classNames';
import { formatAmount } from '@/lib/format';
import type { Price } from '@/types/product';

import styles from './Prices.module.scss';

interface PricesProps {
  prices: Price[];
  className?: string;
}

export default function Prices({ prices, className }: PricesProps) {
  const t = useTranslations();
  const locale = useLocale();
  const mainPrice = prices.find((price) => price.isDefault === 1);
  const extraPrices = prices.filter((price) => price.isDefault === 0);

  return (
    <span className={classNames(styles.prices, className)}>
      {extraPrices.map((price) => (
        <span key={price.symbol} className={styles.prices__extra}>
          {formatAmount(price.value, locale)} {t(`common.currency.${price.symbol}`)}
        </span>
      ))}
      {mainPrice && (
        <span>
          {formatAmount(mainPrice.value, locale)}{' '}
          <span className={styles.prices__currency}>{t(`common.currency.${mainPrice.symbol}`)}</span>
        </span>
      )}
    </span>
  );
}
