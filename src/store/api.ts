import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { OrderWithProducts } from '@/types/order';
import type { Product } from '@/types/product';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Order', 'Product'],
  endpoints: (build) => ({
    getOrders: build.query<OrderWithProducts[], void>({
      query: () => 'orders',
      providesTags: (orders = []) => [
        { type: 'Order', id: 'LIST' },
        ...orders.map((order) => ({ type: 'Order' as const, id: order.id })),
      ],
    }),
    getOrder: build.query<OrderWithProducts, number>({
      query: (id) => `orders/${id}`,
      providesTags: (_order, _error, id) => [{ type: 'Order', id }],
    }),
    deleteOrder: build.mutation<void, number>({
      query: (id) => ({ url: `orders/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Order', id },
        { type: 'Order', id: 'LIST' },
        { type: 'Product', id: 'LIST' },
      ],
    }),
    getProducts: build.query<Product[], string | void>({
      query: (type) => ({ url: 'products', params: type ? { type } : undefined }),
      providesTags: [{ type: 'Product', id: 'LIST' }],
    }),
  }),
});

export const { useGetOrdersQuery, useGetOrderQuery, useDeleteOrderMutation, useGetProductsQuery } = api;
