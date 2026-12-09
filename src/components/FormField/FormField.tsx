import { useId, type ReactNode } from 'react';

import { classNames } from '@/lib/classNames';

import styles from './FormField.module.scss';

export interface FieldControlProps {
  id: string;
  className: string;
  'aria-invalid': boolean;
  'aria-describedby'?: string;
}

interface FormFieldProps {
  label: string;
  error?: string;
  control?: 'input' | 'select' | 'textarea';
  isWide?: boolean;
  children: (props: FieldControlProps) => ReactNode;
}

export default function FormField({ label, error, control = 'input', isWide, children }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={classNames(styles.field, isWide && styles['field--wide'])}>
      <label htmlFor={id} className={styles.field__label}>
        {label}
      </label>
      {children({
        id,
        className: classNames(
          styles.field__control,
          control !== 'input' && styles[`field__control--${control}`],
          error && styles['field__control--invalid'],
        ),
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className={styles.field__error}>
          {error}
        </p>
      )}
    </div>
  );
}
