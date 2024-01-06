import { apiSlice } from "@/app/api/apiSlice";
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/dist/query/react";


export const authApiSlice = apiSlice.injectEndpoints({
    endpoints: builder => ({
        updateUser: builder.mutation({
            query: ({ id, ...credentials }) => ({
                url: `/users/${id}`,
                method: 'PATCH',
                body: { ...credentials },
            }),
            invalidatesTags: ['user'],
        }),


    })
})

export const {
    useUpdateUserMutation
} = authApiSlice