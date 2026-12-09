import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';

import type { OrderInput, OrderWithProducts } from '@/types/order';
import type { Product, ProductInput } from '@/types/product';
import type { LoginInput, User } from '@/types/user';
import type { Warehouse } from '@/types/warehouse';

const baseQuery = fetchBaseQuery({ baseUrl: '/api' });

const baseQueryWithReload: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  queryApi,
  extraOptions,
) => {
  const result = await baseQuery(args, queryApi, extraOptions);

  if (result.error?.status === 401 && queryApi.endpoint !== 'login') {
    window.location.reload();
  }

  return result;
};

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReload,
  tagTypes: ['Order', 'Product'],
  endpoints: (build) => ({
    login: build.mutation<User, LoginInput>({
      query: (credentials) => ({ url: 'auth/login', method: 'POST', body: credentials }),
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: 'auth/logout', method: 'POST' }),
    }),
    getOrders: build.query<OrderWithProducts[], void>({
      query: () => 'orders',
      providesTags: (orders = []) => [
        { type: 'Order', id: 'LIST' },
        ...orders.map((order) => ({ type: 'Order' as const, id: order.id })),
      ],
    }),
    addOrder: build.mutation<OrderWithProducts, OrderInput>({
      query: (order) => ({ url: 'orders', method: 'POST', body: order }),
      async onQueryStarted(_order, { dispatch, queryFulfilled }) {
        try {
          const { data: order } = await queryFulfilled;
          dispatch(api.util.updateQueryData('getOrders', undefined, (orders) => [...orders, order]));
        } catch {}
      },
    }),
    deleteOrder: build.mutation<void, number>({
      query: (id) => ({ url: `orders/${id}`, method: 'DELETE' }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const ordersPatch = dispatch(
          api.util.updateQueryData('getOrders', undefined, (orders) => orders.filter((order) => order.id !== id)),
        );
        const productsPatch = dispatch(
          api.util.updateQueryData('getProducts', undefined, (products) =>
            products.filter((product) => product.orderId !== id),
          ),
        );

        try {
          await queryFulfilled;
        } catch {
          ordersPatch.undo();
          productsPatch.undo();
        }
      },
      invalidatesTags: (_result, _error, id) => [
        { type: 'Order', id },
        { type: 'Order', id: 'LIST' },
        { type: 'Product', id: 'LIST' },
      ],
    }),
    getProducts: build.query<Product[], void>({
      query: () => 'products',
      providesTags: [{ type: 'Product', id: 'LIST' }],
    }),
    addProduct: build.mutation<Product, ProductInput>({
      query: (product) => ({ url: 'products', method: 'POST', body: product }),
      async onQueryStarted(_product, { dispatch, queryFulfilled }) {
        try {
          const { data: product } = await queryFulfilled;
          dispatch(
            api.util.updateQueryData('getOrders', undefined, (orders) => {
              orders.find((order) => order.id === product.orderId)?.products.push(product);
            }),
          );
          dispatch(api.util.updateQueryData('getProducts', undefined, (products) => [...products, product]));
        } catch {}
      },
    }),
    deleteProduct: build.mutation<void, number>({
      query: (id) => ({ url: `products/${id}`, method: 'DELETE' }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const ordersPatch = dispatch(
          api.util.updateQueryData('getOrders', undefined, (orders) => {
            orders.forEach((order) => {
              order.products = order.products.filter((product) => product.id !== id);
            });
          }),
        );
        const productsPatch = dispatch(
          api.util.updateQueryData('getProducts', undefined, (products) =>
            products.filter((product) => product.id !== id),
          ),
        );

        try {
          await queryFulfilled;
        } catch {
          ordersPatch.undo();
          productsPatch.undo();
        }
      },
      invalidatesTags: [
        { type: 'Order', id: 'LIST' },
        { type: 'Product', id: 'LIST' },
      ],
    }),
    getWarehouses: build.query<Warehouse[], void>({
      query: () => 'warehouses',
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useGetOrdersQuery,
  useAddOrderMutation,
  useDeleteOrderMutation,
  useGetProductsQuery,
  useAddProductMutation,
  useDeleteProductMutation,
  useGetWarehousesQuery,
} = api;
