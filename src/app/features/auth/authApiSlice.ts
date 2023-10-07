import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const authApiSlice = createApi({
    reducerPath: "auth-login",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3000/auth",
        credentials: "include",
    }),
    endpoints: builder => ({
        login: builder.mutation({
            query: credentials => ({
                url: '/login',
                method: 'POST',
                body: { ...credentials },
            })
        }),
        register: builder.mutation({
            query: credentials => ({
                url: '/register',
                method: 'POST',
                body: { ...credentials },
            })
        }),

    })
})

export const {
    useLoginMutation,useRegisterMutation
} = authApiSlice