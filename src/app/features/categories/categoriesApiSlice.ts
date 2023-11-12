import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const categoriesApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getCategories: builder.query({
            query: (store) => `/categories/${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["categories"],
        }),
        getCategoryProductsCount: builder.query({
            query: (category) => `/categories/category${category}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            // providesTags: (_) => ["categories"],


        }),
        createCtaegory: builder.mutation({
            query: (data) => ({
                url: `/categories`,
                method: 'POST',
                body: { ...data },
            }),
            invalidatesTags: ['categories'],
        }),
        deleteCategory: builder.mutation({
            query: (id) => ({
                url: `/categories/${id}`,
                method: 'DELETE',
                // body: { ...is },
            }),
            invalidatesTags: ['categories'],

        }),
        editCategory: builder.mutation({
            query: ({ id, ...data }) => ({
                url: `/categories/${id}`,
                method: 'PATCH',
                body: { ...data },
            }),
            invalidatesTags: ['categories'],
        }),

    })
})

export const {
    useDeleteCategoryMutation,
    useGetCategoryProductsCountQuery,
    useGetCategoriesQuery,
    useEditCategoryMutation,
    useCreateCtaegoryMutation
} = categoriesApiSlice