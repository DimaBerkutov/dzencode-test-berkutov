'use client';

import { useLocale, useTranslations } from 'next-intl';

import FormDialog from '@/components/FormDialog/FormDialog';
import FormField from '@/components/FormField/FormField';
import { useForm } from '@/hooks/useForm';
import { parseOrderInput } from '@/lib/validation';
import { useAddOrderMutation } from '@/store/api';
import type { Warehouse } from '@/types/warehouse';

const initialValues = { title: '', description: '', warehouseId: '' };

type OrderValues = typeof initialValues;

function toOrderInput(values: OrderValues) {
  return { ...values, warehouseId: values.warehouseId ? Number(values.warehouseId) : '' };
}

interface AddOrderDialogProps {
  isOpen: boolean;
  warehouses: Warehouse[];
  onClose: () => void;
}

export default function AddOrderDialog({ isOpen, warehouses, onClose }: AddOrderDialogProps) {
  const t = useTranslations();
  const locale = useLocale();
  const [addOrder, { isLoading }] = useAddOrderMutation();
  const form = useForm(initialValues, (values) => parseOrderInput(toOrderInput(values)));

  function close() {
    form.reset();
    onClose();
  }

  async function save() {
    const isSaved = await form.submit((order) => addOrder(order).unwrap());
    if (isSaved) onClose();
  }

  return (
    <FormDialog
      isOpen={isOpen}
      title={t('orders.form.title')}
      submitLabel={t('forms.save')}
      error={form.formError}
      isSubmitting={isLoading}
      onCancel={close}
      onSubmit={save}
    >
      <FormField label={t('orders.form.name')} error={form.getError('title')} isWide>
        {(control) => (
          <input
            {...control}
            type="text"
            value={form.values.title}
            onChange={(event) => form.setValue('title', event.target.value)}
          />
        )}
      </FormField>

      <FormField label={t('orders.form.warehouse')} error={form.getError('warehouseId')} control="select" isWide>
        {(control) => (
          <select
            {...control}
            value={form.values.warehouseId}
            onChange={(event) => form.setValue('warehouseId', event.target.value)}
          >
            <option value="" disabled>
              {t('common.none')}
            </option>
            {warehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name[locale]}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField label={t('orders.form.description')} error={form.getError('description')} control="textarea" isWide>
        {(control) => (
          <textarea
            {...control}
            value={form.values.description}
            onChange={(event) => form.setValue('description', event.target.value)}
          />
        )}
      </FormField>
    </FormDialog>
  );
}
