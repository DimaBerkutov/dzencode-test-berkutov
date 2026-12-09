'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useId, type FormEvent } from 'react';

import FormField from '@/components/FormField/FormField';
import LanguageSwitch from '@/components/LanguageSwitch/LanguageSwitch';
import Logo from '@/components/Logo/Logo';
import { useForm } from '@/hooks/useForm';
import { parseLoginInput } from '@/lib/validation';
import { useLoginMutation } from '@/store/api';

import styles from './Login.module.scss';

const initialValues = {
  email: '',
  password: '',
};

interface LoginProps {
  redirectTo: string;
}

export default function Login({ redirectTo }: LoginProps) {
  const t = useTranslations();
  const router = useRouter();
  const titleId = useId();
  const [login, { isLoading }] = useLoginMutation();
  const form = useForm(initialValues, parseLoginInput);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isLoggedIn = await form.submit((credentials) => login(credentials).unwrap());
    if (!isLoggedIn) return;

    router.replace(redirectTo);
    router.refresh();
  }

  return (
    <main className={styles.login}>
      <form noValidate aria-labelledby={titleId} className={styles.login__card} onSubmit={handleSubmit}>
        <div className={styles.login__header}>
          <Logo />
          <LanguageSwitch isCompact />
        </div>

        <h1 id={titleId} className={styles.login__title}>
          {t('login.title')}
        </h1>

        <FormField label={t('login.email')} error={form.getError('email')} isWide>
          {(control) => (
            <input
              {...control}
              type="email"
              autoComplete="username"
              value={form.values.email}
              onChange={(event) => form.setValue('email', event.target.value)}
            />
          )}
        </FormField>

        <FormField label={t('login.password')} error={form.getError('password')} isWide>
          {(control) => (
            <input
              {...control}
              type="password"
              autoComplete="current-password"
              value={form.values.password}
              onChange={(event) => form.setValue('password', event.target.value)}
            />
          )}
        </FormField>

        {form.formError && (
          <p role="alert" className={styles.login__error}>
            {form.formError}
          </p>
        )}

        <button type="submit" className={styles.login__submit} disabled={isLoading}>
          {t('login.submit')}
        </button>

        <p className={styles.login__hint}>{t('login.demoHint')}</p>
      </form>
    </main>
  );
}
