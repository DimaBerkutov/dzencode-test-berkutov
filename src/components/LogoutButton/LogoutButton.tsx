'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { LOGIN_PAGE } from '@/lib/routes';
import { api, useLogoutMutation } from '@/store/api';
import { useAppDispatch } from '@/store/hooks';

import styles from './LogoutButton.module.scss';

export default function LogoutButton() {
  const t = useTranslations();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [logout, { isLoading }] = useLogoutMutation();

  async function handleClick() {
    await logout();
    dispatch(api.util.resetApiState());
    router.replace(LOGIN_PAGE);
    router.refresh();
  }

  return (
    <button type="button" className={styles['logout-button']} disabled={isLoading} onClick={handleClick}>
      {t('settings.logout')}
    </button>
  );
}
