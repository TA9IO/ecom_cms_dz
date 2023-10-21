import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const storeAPISlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getStores: builder.query({
            query :() => '/stores',
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["store"],
        }),
        getSingleStores: builder.query({
            query :(storeid) => `/stores/${storeid}`,
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            providesTags: (_) => ["store"],
        }),
        createStore: builder.mutation({
            query: StoreCredentials => ({
                url: '/stores',
                method: 'POST',
                body: { ...StoreCredentials },
            }),
            
        }),

    })
})

export const {
useGetStoresQuery, useCreateStoreMutation,useGetSingleStoresQuery
} = storeAPISlice