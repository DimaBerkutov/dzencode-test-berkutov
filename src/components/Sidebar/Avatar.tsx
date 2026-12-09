'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useRef, useState, type ChangeEvent } from 'react';

import GearIcon from '@/components/icons/GearIcon';
import { useStorageValue } from '@/hooks/useStorageValue';
import { classNames } from '@/lib/classNames';
import { resizeImage } from '@/lib/image';
import { writeStorage } from '@/lib/storage';

import styles from './Avatar.module.scss';

const STORAGE_KEY = 'avatar';
const PHOTO_SIZE = 192;
const DEFAULT_PHOTO = '/images/avatar.webp';

export default function Avatar() {
  const t = useTranslations();
  const photo = useStorageValue(STORAGE_KEY);
  const inputRef = useRef<HTMLInputElement>(null);
  const [hasError, setHasError] = useState(false);

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    try {
      const resizedPhoto = await resizeImage(file, PHOTO_SIZE);
      setHasError(!writeStorage(STORAGE_KEY, resizedPhoto));
    } catch {
      setHasError(true);
    }
  }

  return (
    <div className={styles.avatar}>
      <div className={styles.avatar__frame}>
        <Image
          src={photo ?? DEFAULT_PHOTO}
          alt={t('avatar.photo')}
          width={96}
          height={96}
          loading="eager"
          className={classNames(styles.avatar__photo, !photo && styles['avatar__photo--default'])}
        />
        <button
          type="button"
          className={styles.avatar__button}
          aria-label={t('avatar.change')}
          onClick={() => inputRef.current?.click()}
        >
          <GearIcon />
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          aria-label={t('avatar.change')}
          className={styles.avatar__input}
          tabIndex={-1}
          onChange={handleFileChange}
        />
      </div>
      {hasError && (
        <p role="alert" className={styles.avatar__error}>
          {t('avatar.error')}
        </p>
      )}
    </div>
  );
}
