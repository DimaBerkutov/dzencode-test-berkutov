'use client';

import { useTranslations } from 'next-intl';

import FormDialog from '@/components/FormDialog/FormDialog';
import FormField from '@/components/FormField/FormField';
import { useForm } from '@/hooks/useForm';
import { parseProductInput } from '@/lib/validation';
import { useAddProductMutation } from '@/store/api';
import { PRODUCT_STATUSES, PRODUCT_TYPES } from '@/types/product';

const initialValues = {
  title: '',
  serialNumber: '',
  type: '',
  specification: '',
  status: 'available',
  isNew: '1',
  price: '',
  guaranteeStart: '',
  guaranteeEnd: '',
  group: '',
  user: '',
};

type ProductValues = typeof initialValues;

function toNumber(value: string): number {
  return value.trim() === '' ? Number.NaN : Number(value);
}

function toProductInput(values: ProductValues, orderId: number) {
  return {
    ...values,
    orderId,
    serialNumber: toNumber(values.serialNumber),
    isNew: Number(values.isNew),
    price: toNumber(values.price),
  };
}

interface AddProductDialogProps {
  orderId: number | null;
  onClose: () => void;
}

export default function AddProductDialog({ orderId, onClose }: AddProductDialogProps) {
  const t = useTranslations();
  const [addProduct, { isLoading }] = useAddProductMutation();
  const form = useForm(initialValues, (values) => parseProductInput(toProductInput(values, orderId ?? 0)));

  function close() {
    form.reset();
    onClose();
  }

  async function save() {
    const isSaved = await form.submit((product) => addProduct(product).unwrap());
    if (isSaved) onClose();
  }

  return (
    <FormDialog
      isOpen={orderId !== null}
      title={t('products.form.title')}
      submitLabel={t('forms.save')}
      error={form.formError}
      isSubmitting={isLoading}
      onCancel={close}
      onSubmit={save}
    >
      <FormField label={t('products.form.name')} error={form.getError('title')} isWide>
        {(control) => (
          <input
            {...control}
            type="text"
            value={form.values.title}
            onChange={(event) => form.setValue('title', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.serialNumber')} error={form.getError('serialNumber')}>
        {(control) => (
          <input
            {...control}
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={form.values.serialNumber}
            onChange={(event) => form.setValue('serialNumber', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.type')} error={form.getError('type')} control="select">
        {(control) => (
          <select {...control} value={form.values.type} onChange={(event) => form.setValue('type', event.target.value)}>
            <option value="" disabled>
              {t('common.none')}
            </option>
            {PRODUCT_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`productTypes.${type}`)}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label={t('products.form.specification')} error={form.getError('specification')}>
        {(control) => (
          <input
            {...control}
            type="text"
            value={form.values.specification}
            onChange={(event) => form.setValue('specification', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.price')} error={form.getError('price')}>
        {(control) => (
          <input
            {...control}
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={form.values.price}
            onChange={(event) => form.setValue('price', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.status')} error={form.getError('status')} control="select">
        {(control) => (
          <select
            {...control}
            value={form.values.status}
            onChange={(event) => form.setValue('status', event.target.value)}
          >
            {PRODUCT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {t(`common.status.${status}`)}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label={t('products.form.condition')} error={form.getError('isNew')} control="select">
        {(control) => (
          <select
            {...control}
            value={form.values.isNew}
            onChange={(event) => form.setValue('isNew', event.target.value)}
          >
            <option value="1">{t('products.condition.new')}</option>
            <option value="0">{t('products.condition.used')}</option>
          </select>
        )}
      </FormField>

      <FormField label={t('products.form.guaranteeStart')} error={form.getError('guaranteeStart')}>
        {(control) => (
          <input
            {...control}
            type="date"
            value={form.values.guaranteeStart}
            onChange={(event) => form.setValue('guaranteeStart', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.guaranteeEnd')} error={form.getError('guaranteeEnd')}>
        {(control) => (
          <input
            {...control}
            type="date"
            min={form.values.guaranteeStart}
            value={form.values.guaranteeEnd}
            onChange={(event) => form.setValue('guaranteeEnd', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.group')} error={form.getError('group')}>
        {(control) => (
          <input
            {...control}
            type="text"
            value={form.values.group}
            onChange={(event) => form.setValue('group', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('products.form.user')} error={form.getError('user')}>
        {(control) => (
          <input
            {...control}
            type="text"
            value={form.values.user}
            onChange={(event) => form.setValue('user', event.target.value)}
          />
        )}
      </FormField>
    </FormDialog>
  );
}
