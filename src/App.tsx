import { RouterProvider } from "react-router-dom";

import {
  createBrowserRouter,
} from "react-router-dom";


import Dashboard from './routes/Dashboard.tsx';
import Home from "./routes/Home.tsx";
import Orders from './routes/Orders.tsx';
import Login from "./routes/Login.tsx";
import Register from "./routes/Register.tsx";
import i18n from "./i18n.ts";
import { useEffect } from "react";
import { authIsReady } from "./app/features/auth/authSlice.ts";

import { useAppSelector, useAppDispatch } from '@/app/hooks.ts'


// import { useEffect } from "react";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/Dashboard",
    element: <Dashboard />,
    children: [
      {
        path: "orders",
        element: <Orders />,

      },
    ],
  },
  {
    path: "/auth",
    children: [
      {
        path: "login",
        element: <Login />,
      }
      ,
      {
        path: "register",
        element: <Register />
      }
    ]
  }
]);


export default function App() {

  document.body.dir = i18n.dir()
  const authState = useAppSelector(state =>  state.auth.authState)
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
    <h1 className="text-9xl" >Loading...</h1>
  ) : (
    <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />
  )
}

