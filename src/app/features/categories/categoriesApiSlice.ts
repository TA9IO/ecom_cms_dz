import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const categoriesApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getCategories: builder.query({
            query: (store) => `/categories/${store}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            // providesTags: (_) => ["categories"],
        }),
        getCategoryProductsCount: builder.query({
            query: (category) => `/categories/category${category}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            // providesTags: (_) => ["categories"],
        }),
        createCategory: builder.mutation({
            query: CategoriesCredentials => ({
                url: '/categories',
                method: 'POST',
                body: { ...CategoriesCredentials },
            }),

        }),

    })
})

export const {
    useCreateCategoryMutation, useGetCategoryProductsCountQuery, useGetCategoriesQuery
} = categoriesApiSlice