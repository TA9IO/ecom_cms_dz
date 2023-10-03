import React from 'react'
import ReactDOM from 'react-dom/client'

import { ThemeProvider } from "@/components/theme-provider"
import App from './App.tsx'

import './i18n';
import './index.css'

import { store } from './app/store'
import { Provider } from 'react-redux'


import { Toaster } from "@/components/ui/toaster"

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <App />
        <Toaster />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>,
)

