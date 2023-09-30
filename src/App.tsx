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

  return (
      <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />
  )
}

