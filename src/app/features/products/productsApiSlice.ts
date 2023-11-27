import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const productsApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getProducts: builder.query({
            query: (store) => `/products/${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["products"],
        }),
        // getCategoryProductsCount: builder.query({
        //     query: (category) => `/categories/category${category}`,
        //     // eslint-disable-next-line @typescript-eslint/no-unused-vars
        //     // providesTags: (_) => ["categories"],


        // }),
        createProduct: builder.mutation({
            query: (data) => ({
                url: `/products`,
                method: 'POST',
                body: { ...data },
            }),
            invalidatesTags: ['products'],
        }),
        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/${id}`,
                method: 'DELETE',
                // body: {},
            }),
            invalidatesTags: ['products'],

        }),
        editProduct: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/products/${id}`,
                method: 'PATCH',
                body: { ...data },
            }),
            invalidatesTags: ['products'],
        }),

    })
})

export const {
    useGetProductsQuery,
    useDeleteProductMutation,
    useEditProductMutation,
    useCreateProductMutation
} = productsApiSlice