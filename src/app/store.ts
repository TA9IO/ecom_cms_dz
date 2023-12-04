import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { useDispatch } from 'react-redux'
import { apiSlice } from './api/apiSlice'
import authReducer from './features/auth/authSlice'
import ordersSlice from './features/orders/ordersSlice'
import storeReducer from './features/stores/storeSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    store: storeReducer,
    orders: ordersSlice,
    [apiSlice.reducerPath]: apiSlice.reducer,


  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true,
})
setupListeners(store.dispatch)



// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export const useAppDispatch: () => AppDispatch = useDispatch // Export a hook that can be reused to resolve types

