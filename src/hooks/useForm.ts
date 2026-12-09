import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { isRecord, type FieldError, type FormErrors, type ParseResult } from '@/lib/validation';

function getResponseErrors(error: unknown): FormErrors | null {
  if (!isRecord(error) || !isRecord(error.data) || !isRecord(error.data.errors)) return null;
  return error.data.errors as FormErrors;
}

export function useForm<Values extends Record<string, string>, Data>(
  initialValues: Values,
  parse: (values: Values) => ParseResult<Data>,
) {
  const t = useTranslations();
  const [values, setValues] = useState(initialValues);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<FormErrors>({});
  const [isFailed, setIsFailed] = useState(false);

  const errors: FormErrors = isSubmitted ? { ...parse(values).errors, ...serverErrors } : {};

  function setValue(name: keyof Values & string, value: string) {
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setServerErrors(({ [name]: _removed, ...otherErrors }) => otherErrors);
    setIsFailed(false);
  }

  function getError(name: keyof Values & string): string | undefined {
    const error: FieldError | undefined = errors[name];
    return error && t(`forms.errors.${error}`);
  }

  function reset() {
    setValues(initialValues);
    setIsSubmitted(false);
    setServerErrors({});
    setIsFailed(false);
  }

  async function submit(send: (data: Data) => Promise<unknown>): Promise<boolean> {
    setIsSubmitted(true);

    const { data } = parse(values);
    if (!data) return false;

    try {
      await send(data);
      reset();
      return true;
    } catch (error) {
      const responseErrors = getResponseErrors(error);

      if (responseErrors && Object.keys(responseErrors).every((name) => name in values)) {
        setServerErrors(responseErrors);
      } else {
        setIsFailed(true);
      }

      return false;
    }
  }

  return {
    values,
    setValue,
    getError,
    formError: isFailed ? t('forms.errors.submitFailed') : undefined,
    submit,
    reset,
  };
}
