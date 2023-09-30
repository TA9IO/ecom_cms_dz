import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const authApiSlice = createApi({
    reducerPath: "auth-login",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3000/auth",
        credentials: "include",
        // prepareHeaders: (headers, { getState }) => {
        //     const token = getState().auth.token
        //     if (token) {
        //         headers.set("Authorization", `Bearer ${token}`)
        //     }
        //     return headers
        // }

    }),
    endpoints: builder => ({
        login: builder.mutation({
            query: credentials => ({
                url: '/login',
                method: 'POST',
                body: { ...credentials },
            })
        }),
    })
})

export const {
    useLoginMutation
} = authApiSlice