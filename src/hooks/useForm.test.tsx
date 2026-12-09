import { act, renderHook } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';

import { parseLoginInput } from '@/lib/validation';
import en from '@/messages/en.json';

import { useForm } from './useForm';

const initialValues = { email: '', password: '' };

function wrapper({ children }: { children: ReactNode }) {
  return (
    <NextIntlClientProvider locale="en" messages={en}>
      {children}
    </NextIntlClientProvider>
  );
}

function renderForm() {
  return renderHook(() => useForm(initialValues, parseLoginInput), { wrapper });
}

describe('useForm', () => {
  it('shows no errors before the first submit', () => {
    const { result } = renderForm();

    expect(result.current.getError('email')).toBeUndefined();
  });

  it('shows translated errors after a failed submit', async () => {
    const { result } = renderForm();

    await act(() => result.current.submit(jest.fn()));

    expect(result.current.getError('email')).toBe('Fill in this field');
  });

  it('sends parsed data and resets the form after success', async () => {
    const send = jest.fn().mockResolvedValue(undefined);
    const { result } = renderForm();

    act(() => {
      result.current.setValue('email', ' manager@inventory.test ');
      result.current.setValue('password', 'secret');
    });
    const isSent = await act(() => result.current.submit(send));

    expect(isSent).toBe(true);
    expect(send).toHaveBeenCalledWith({ email: 'manager@inventory.test', password: 'secret' });
    expect(result.current.values).toEqual(initialValues);
  });

  it('shows a field error from the server and clears it when the field changes', async () => {
    const { result } = renderForm();

    act(() => {
      result.current.setValue('email', 'manager@inventory.test');
      result.current.setValue('password', 'wrong');
    });
    await act(() =>
      result.current.submit(() => Promise.reject({ data: { errors: { password: 'invalidCredentials' } } })),
    );

    expect(result.current.getError('password')).toBe('Wrong email or password');

    act(() => result.current.setValue('password', 'other'));

    expect(result.current.getError('password')).toBeUndefined();
  });

  it('shows a common error when the request fails', async () => {
    const { result } = renderForm();

    act(() => {
      result.current.setValue('email', 'manager@inventory.test');
      result.current.setValue('password', 'secret');
    });
    await act(() => result.current.submit(() => Promise.reject(new Error('Network error'))));

    expect(result.current.formError).toBe('Could not save. Please try again');
  });
});
