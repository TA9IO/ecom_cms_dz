/* eslint-disable react-hooks/exhaustive-deps */
import HeaderNav from '@/components/side-bar/header-nav';
import Sidebar from '@/components/side-bar/side-bar';
import { useTranslation, } from 'react-i18next';
import { Link, Outlet, useParams } from 'react-router-dom';

import { useGetSingleStoresQuery } from '@/app/features/stores/storeApiSlice';
import { setSelectedStoreData } from '@/app/features/stores/storeSlice';
import { useAppDispatch } from '@/app/hooks';
import ErrorPage from '@/pages/error-page';
import { Store } from 'lucide-react';

function Dashboard() {
  const { t } = useTranslation()
  const { storeid } = useParams()
  const { data: store, error, isError, isLoading } = useGetSingleStoresQuery(storeid)
  const dispatch = useAppDispatch()
  // const navigate = useNavigate()


  console.log({ error, isError })
  console.log({ storeid, store })


  if (isLoading) {
    return <div className='h-screen w-full flex justify-center items-center' >
      <div className=" 
    loader border-t-2 rounded-full border-yellow-500 bg-yellow-300 animate-ping aspect-square w-24 flex justify-center items-center text-yellow-700 absolute "><Store /></div>
    </div>
  }
  
  
  if (store && !isError) {
    console.log("Array has data");
    dispatch(setSelectedStoreData(store))
  }


  if (error && isError) {
    return <ErrorPage />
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