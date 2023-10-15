import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const storeAPISlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getStores: builder.query({
            query :() => '/stores'

        }),
        createStore: builder.mutation({
            query: StoreCredentials => ({
                url: '/stores',
                method: 'POST',
                body: { ...StoreCredentials },
            })
        }),

    })
})

export const {
useGetStoresQuery, useCreateStoreMutation
} = storeAPISlice