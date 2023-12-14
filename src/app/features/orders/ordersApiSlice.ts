import { apiSlice } from "@/app/api/apiSlice";
import { Product } from "@/pages/products/columns";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";

export enum OrderStatus {
    ORDER_PLACED = 'ORDER_PLACED',
    CONFIRMED = 'CONFIRMED',

    CANCELED = 'CANCELED',
    SHIPPED = 'SHIPPED',

    PENDING = 'PENDING',
    RETURNED = 'RETURNED',
    DELIVERED = 'DELIVERED',

    SUSPECTED_SPAM = 'SPAM',
}

export type Order = {
    status: OrderStatus;
    productPrice: number;
    clientNumber: string;
    clientName: string;
    wilaya: string;
    shippingPrice: number;
    product: Product;
    store: string;
    note: null | string;
    id: number;
    freeShipping: boolean;
    createdAt: string;
    updatedAt: string;
};

export const ordersApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
    
        getOrders: builder.query({
            query: (store) => `/orders/${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["orders"],
        }),
        getOrdersSummary: builder.query({
            query: (store) => `/orders/summary?store=${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["orders"],
        }),
        getOrdersCount: builder.query({
            query: (store) => `/orders/counts?store=${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["orders"],
        }),
        createOrder: builder.mutation({
            query: (data) => ({
                url: `/orders`,
                method: 'POST',
                body: { ...data },
            }),
            invalidatesTags: ['orders'],
        }),
        deleteOrder: builder.mutation({
            query: (id) => ({
                url: `/orders/${id}`,
                method: 'DELETE',
                // body: {},
            }),
            invalidatesTags: ['orders'],

        }),
        editOrder: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/orders/${id}`,
                method: 'PATCH',
                body: { ...data },
            }),
            invalidatesTags: ['orders'],
        }),

    })
})

export const {
    useGetOrdersQuery,
    useEditOrderMutation,
    useDeleteOrderMutation,
    useCreateOrderMutation,
    useGetOrdersCountQuery,
    useGetOrdersSummaryQuery,
} = ordersApiSlice