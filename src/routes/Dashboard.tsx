import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import HeaderNav from '@/components/side-bar/header-nav'
import Sidebar from '@/components/side-bar/side-bar'
import { useTranslation, } from 'react-i18next';
function Dashboard() {
const {t} = useTranslation()

  return (
    <div>

      <Sidebar />



      <div className="md:ps-64 flex flex-col">
        
        <HeaderNav/>
        
        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <h1 className="text-3xl font-bold text-gray-900  ">{t('dashboard')}</h1>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {/* Replace with your content */}
              <Outlet/>
              {/* /End replace */}
            </div>
          </div>
        </main>
      </div>

    </div>

  )
}

export default Dashboard