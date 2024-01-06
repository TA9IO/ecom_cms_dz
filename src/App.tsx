import { RouterProvider } from "react-router-dom";

import {
  createBrowserRouter,
} from "react-router-dom";

import { lazy, Suspense, useEffect } from 'react';
import { authIsReady } from "./app/features/auth/authSlice.ts";
import i18n from "./i18n.ts";
const Home = lazy(() => import('./routes/Home.tsx'));
const Login = lazy(() => import('./routes/Login.tsx'));
const Brands = lazy(() => import('./routes/Brands.tsx'));
const Orders = lazy(() => import('./routes/Orders.tsx'));
const Products = lazy(() => import("./routes/Products.tsx"));
const Register = lazy(() => import('./routes/Register.tsx'));
const Inventory = lazy(() => import('./routes/Inventory.tsx'));
const Dashboard = lazy(() => import('./routes/Dashboard.tsx'));
const Analytics = lazy(() => import('./routes/Analytics.tsx'));
const Categories = lazy(() => import("./routes/Categories.tsx"));
const SelectStore = lazy(() => import("./routes/SelectStore.tsx"));
const CreateStore = lazy(() => import("./routes/CreateStore.tsx"));
const CreateOrder = lazy(() => import("./routes/CreateOrder.tsx"));
const CreateProduct = lazy(() => import("./routes/CreateProduct.tsx"));
const ProtectedRoute = lazy(() => import("./utils/ProtectedRoute.ts.tsx"));

import { useAppDispatch, useAppSelector } from '@/app/hooks.ts';
import Loader from "./components/loader.tsx";
import Profile from "./routes/Profile.tsx";







export default function App() {
  const access_token = useAppSelector(state => state.auth.access_token)

  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <Suspense fallback={<Loader />}>
          <Home />
        </Suspense>
      ),
    },
    {
      path: '/profile',
      element: (
        <Suspense fallback={<Loader />}>
          <Profile />
        </Suspense>
      ),
    },
  
    {
      path: '/create-store',

      element: (
        <Suspense fallback={<Loader />}>
          <ProtectedRoute access_token={access_token} redirectPath="/auth/login" >
            <CreateStore />
          </ProtectedRoute>
        </Suspense>
      ),

    },
    {
      path: '/select-store',
      element: (
        <Suspense fallback={<Loader />}>
          <ProtectedRoute access_token={access_token} redirectPath="/auth/login" >
            <SelectStore />
          </ProtectedRoute>
        </Suspense>
      ),

    },
    {
      path: 'dashboard',
      children:
        [
          {
            path: ':storeid',
            element: (
              <Suspense fallback={<Loader />}>
                <ProtectedRoute access_token={access_token} redirectPath="/auth/login" >
                  <Dashboard />
                </ProtectedRoute>
              </Suspense>
            ),
            children: [
              {
                path: 'orders',
                element: (
                  <Suspense fallback={<Loader />}>
                    <Orders />
                  </Suspense>
                ),
              },
              {
                path: 'analytics',
                element: (
                  <Suspense fallback={<Loader />}>
                    <Analytics />
                  </Suspense>
                ),
              },
              {
                path: 'categories',
                element: (
                  <Suspense fallback={<Loader />}>
                    <Categories />
                  </Suspense>
                ),
              },
              {
                path: 'brands',
                element: (
                  <Suspense fallback={<Loader />}>
                    <Brands />
                  </Suspense>
                ),
              },
              {
                path: 'products',
                element: (
                  <Suspense fallback={<Loader />}>
                    <Products />
                  </Suspense>
                ),
              },
              {
                path: 'Inventory',
                element: (
                  <Suspense fallback={<Loader />}>
                    <Inventory />
                  </Suspense>
                ),
              },
              {
                path: 'createproduct',
                element: (
                  <Suspense fallback={<Loader />}>
                    <CreateProduct />
                  </Suspense>
                ),
              },
              {
                path: 'createOrder',
                element: (
                  <Suspense fallback={<Loader />}>
                    <CreateOrder />
                  </Suspense>
                ),
              },
              
            ],
          }
        ]
    },



    {
      path: '/auth',
      children: [
        {
          path: 'login',
          element: (

            <Suspense fallback={<Loader />}>
              <ProtectedRoute access_token={!access_token} redirectPath="/select-store" >
                <Login />
              </ProtectedRoute>
            </Suspense>
          ),
        },
        {
          path: 'register',
          element: (
            <Suspense fallback={<Loader />}>
              <ProtectedRoute access_token={!access_token} redirectPath="/select-store" >
                <Register />
              </ProtectedRoute>
            </Suspense>
          ),
        },
      ],
    },
  ]);

  document.body.dir = i18n.dir()
  const authState = useAppSelector(state => state.auth.authState)
  const dispatch = useAppDispatch()

  useEffect(() => {
    // Read user, access_token, and refresh_token from local storage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const access_token = localStorage.getItem('access_token') || '';
    const refresh_token = localStorage.getItem('refresh_token') || '';

    // Dispatch the authIsReady action with the retrieved values

    dispatch(authIsReady({ user, access_token, refresh_token }));

  }, [dispatch]);


  return !authState ? (
    <Loader />
  ) : (

    <RouterProvider router={router} fallbackElement={<Loader />} />
  )
}

