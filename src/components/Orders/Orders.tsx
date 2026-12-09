'use client';

import dynamic from 'next/dynamic';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import DeleteDialog from '@/components/DeleteDialog/DeleteDialog';
import { useSearchText } from '@/hooks/useSearchText';
import { classNames } from '@/lib/classNames';
import { matchesSearch } from '@/lib/search';
import {
  useDeleteOrderMutation,
  useDeleteProductMutation,
  useGetOrdersQuery,
  useGetWarehousesQuery,
} from '@/store/api';
import { useHydrateApi } from '@/store/useHydrateApi';
import type { OrderWithProducts } from '@/types/order';
import type { Product } from '@/types/product';
import type { Warehouse } from '@/types/warehouse';

import OrderCard from './OrderCard';
import OrderDetails from './OrderDetails';
import styles from './Orders.module.scss';

const AddOrderDialog = dynamic(() => import('./AddOrderDialog'), { ssr: false });
const AddProductDialog = dynamic(() => import('./AddProductDialog'), { ssr: false });

interface OrdersProps {
  orders: OrderWithProducts[];
  warehouses: Warehouse[];
}

export default function Orders({ orders: initialOrders, warehouses: initialWarehouses }: OrdersProps) {
  const t = useTranslations();
  const locale = useLocale();

  useHydrateApi([
    { endpointName: 'getOrders', arg: undefined, value: initialOrders },
    { endpointName: 'getWarehouses', arg: undefined, value: initialWarehouses },
  ]);

  const { data: orders = [] } = useGetOrdersQuery();
  const { data: warehouses = [] } = useGetWarehousesQuery();
  const searchText = useSearchText();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [detailsId, setDetailsId] = useState<number | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<OrderWithProducts | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isAddingOrder, setIsAddingOrder] = useState(false);
  const [productOrderId, setProductOrderId] = useState<number | null>(null);
  const [deleteOrder] = useDeleteOrderMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const selectedOrder = orders.find((order) => order.id === selectedId);
  const detailsOrder = orders.find((order) => order.id === detailsId);
  const visibleOrders = orders.filter((order) => matchesSearch(order.title[locale], searchText));

  function toggleOrder(id: number) {
    if (id === selectedId) {
      setSelectedId(null);
      return;
    }

    setSelectedId(id);
    setDetailsId(id);
  }

  function confirmDeleteOrder() {
    if (!orderToDelete) return;

    if (orderToDelete.id === selectedId) setSelectedId(null);
    deleteOrder(orderToDelete.id);
    setOrderToDelete(null);
  }

  function confirmDeleteProduct() {
    if (!productToDelete) return;

    deleteProduct(productToDelete.id);
    setProductToDelete(null);
  }

  return (
    <section className={styles.orders}>
      <div className={styles.orders__header}>
        <button
          type="button"
          className={styles.orders__add}
          aria-label={t('orders.add')}
          onClick={() => setIsAddingOrder(true)}
        />
        <h1 className={styles.orders__title}>
          {t('common.titleWithCount', { title: t('orders.title'), count: visibleOrders.length })}
        </h1>
      </div>

      {visibleOrders.length === 0 ? (
        <p className={styles.orders__empty}>{orders.length === 0 ? t('orders.empty') : t('common.notFound')}</p>
      ) : (
        <div className={styles.orders__content}>
          <ul className={classNames(styles.orders__list, selectedOrder && styles['orders__list--compact'])}>
            {visibleOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                isCompact={Boolean(selectedOrder)}
                isSelected={order.id === selectedOrder?.id}
                onSelect={() => toggleOrder(order.id)}
                onDelete={() => setOrderToDelete(order)}
              />
            ))}
          </ul>

          <div
            className={classNames(styles.orders__details, selectedOrder && styles['orders__details--open'])}
            inert={!selectedOrder}
          >
            {detailsOrder && (
              <OrderDetails
                order={detailsOrder}
                onClose={() => setSelectedId(null)}
                onAddProduct={() => setProductOrderId(detailsOrder.id)}
                onDeleteProduct={setProductToDelete}
              />
            )}
          </div>
        </div>
      )}

      <AddOrderDialog isOpen={isAddingOrder} warehouses={warehouses} onClose={() => setIsAddingOrder(false)} />
      <AddProductDialog orderId={productOrderId} onClose={() => setProductOrderId(null)} />
      <DeleteDialog
        isOpen={orderToDelete !== null}
        question={t('orders.deleteQuestion')}
        products={orderToDelete?.products ?? []}
        onCancel={() => setOrderToDelete(null)}
        onConfirm={confirmDeleteOrder}
      />
      <DeleteDialog
        isOpen={productToDelete !== null}
        question={t('products.deleteQuestion')}
        products={productToDelete ? [productToDelete] : []}
        onCancel={() => setProductToDelete(null)}
        onConfirm={confirmDeleteProduct}
      />
    </section>
  );
}
