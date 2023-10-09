import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const storeAPISlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        getStores: builder.query({
            query :() => '/auth/profile'

        })

    })
})

export const {
useGetStoresQuery
} = storeAPISlice