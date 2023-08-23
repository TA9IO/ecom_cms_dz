import { Button } from "./components/ui/button"


import LanguageToggle from "./components/language-toggle"

import { ModeToggle } from '@/components/mode-toggle'
import { Link, RouterProvider } from "react-router-dom"
import { useTranslation, } from 'react-i18next';

import {
  createBrowserRouter,
  
} from "react-router-dom";

import Orders from './routes/Orders.tsx'
import Dashboard from './routes/Dashboard.tsx';
import Home from "./routes/Home.tsx"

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
]);



export default function App() {
  return <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />;
}

