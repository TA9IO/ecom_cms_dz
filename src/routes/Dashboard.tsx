/* eslint-disable react-hooks/exhaustive-deps */
import HeaderNav from '@/components/side-bar/header-nav';
import Sidebar from '@/components/side-bar/side-bar';
import { useTranslation, } from 'react-i18next';
import { Link, Outlet, useNavigate, useParams } from 'react-router-dom';

import { useGetSingleStoresQuery, useGetStoresQuery } from '@/app/features/stores/storeApiSlice';
import { setStoreData } from '@/app/features/stores/storeSlice';
import { useAppDispatch } from '@/app/hooks';
import ErrorPage from '@/pages/error-page';



function Dashboard() {
  const { t } = useTranslation()
  const { storeid } = useParams()
  const { data: stores, isLoading } = useGetStoresQuery("")
  const { data: store, error, isError } = useGetSingleStoresQuery(storeid)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  
  
  console.log({error, isError})
  console.log({storeid, store})
  
  
  if (stores && stores.length === 0) {
    console.log("No data in the array");
    navigate('/create-store', { state: { noStore: true }, replace: true })
    return <h1>Redirecting...</h1>
  } else {
    console.log("Array has data");
    dispatch(setStoreData(stores))
  }

  if (isLoading) {
    return <h1>getting Stores...</h1>
  }
  
  if (error && isError) {
    return <ErrorPage/>
  }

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
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 overflow-auto">
              {/* Replace with your content */}
              <Link to={'orders'} >orders</Link>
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