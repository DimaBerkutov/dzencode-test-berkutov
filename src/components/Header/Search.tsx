'use client';

import { useTranslations } from 'next-intl';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSearchText } from '@/store/searchSlice';

import styles from './Search.module.scss';

export default function Search() {
  const t = useTranslations();
  const dispatch = useAppDispatch();
  const searchText = useAppSelector((state) => state.search.text);

  return (
    <input
      type="search"
      className={styles.search}
      placeholder={t('header.search')}
      aria-label={t('header.search')}
      value={searchText}
      onChange={(event) => dispatch(setSearchText(event.target.value))}
    />
  );
}
