import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const brandsApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getBrands: builder.query({
            query: (store) => `/brands/${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["brands"],
        }),

        createBrand: builder.mutation({
            query: (data) => ({
                url: `/brands`,
                method: 'POST',
                body: { ...data },
            }),
            invalidatesTags: ['brands'],
        }),
        deleteBrand: builder.mutation({
            query: (id) => ({
                url: `/brands/${id}`,
                method: 'DELETE',
                // body: {},
            }),
            invalidatesTags: ['brands'],

        }),
        editBrand: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/brands/${id}`,
                method: 'PATCH',
                body: { ...data },
            }),
            invalidatesTags: ['brands'],
        }),

    })
})

export const {
    useGetBrandsQuery,
    useCreateBrandMutation,
    useDeleteBrandMutation,
    useEditBrandMutation
} = brandsApiSlice