import HeaderNav from '@/components/side-bar/header-nav'
import Sidebar from '@/components/side-bar/side-bar'
import { useTranslation, } from 'react-i18next';
import { Button } from '@/components/ui/button'
import { Outlet } from 'react-router-dom'

import { selectCurrentUser, selectCurrentToken } from '@/app/features/auth/authSlice'
import { useSelector } from "react-redux";
import { Link } from 'react-router-dom';


function Dashboard() {
  const { t } = useTranslation()
  
  const user = useSelector(selectCurrentUser)
  const token = useSelector(selectCurrentToken)

  return (
    <div>

      <Sidebar />
      <div className="md:ps-64 flex flex-col">

        <HeaderNav />

        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <h1 className="text-3xl font-bold">{t('dashboard')}</h1>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {/* Replace with your content */}
              {JSON.stringify(
                {user, token}
              )}
              <Outlet />
              {/* /End replace */}
            </div>
          </div>
        </main>
      </div>

    </div>

  )
}

export default Dashboard