/* eslint-disable react-hooks/exhaustive-deps */
import HeaderNav from '@/components/side-bar/header-nav';
import Sidebar from '@/components/side-bar/side-bar';
import { useTranslation, } from 'react-i18next';
import { Link, Outlet, useNavigate } from 'react-router-dom';

import { useGetStoresQuery } from '@/app/features/stores/storeApiSlice';
import { setStoreData } from '@/app/features/stores/storeSlice';
import { useAppDispatch } from '@/app/hooks';



function Dashboard() {
  const { t } = useTranslation()
  // const { toast } = useToast();
  // const location = useLocation()
  const { data : stores, isLoading  } = useGetStoresQuery("")
  const dispatch = useAppDispatch()
  // useEffect(() => {
  //   if (location.state && location.state.justAuthenticated) {

  //     toast({
  //       variant: "default",

  //       duration: 4000,
  //       title: `Welcome!`, // Replace 'user.name' with the user's name
  //       description: "You are now logged in.", // You can customize this description

  //       style: { border: "1px solid #57b650" }
  //     });
  //     window.history.replaceState({}, document.title)


  //   }

  // }, [])
  const navigate = useNavigate()
  if (stores && stores.length === 0) {
    // Array is empty
    console.log("No data in the array");
    navigate('/create-store',  {state: {noStore: true}, replace: true})
    return <h1>Redirecting...</h1>
  } else { 
    // Array contains data
    console.log("Array has data");
    dispatch(setStoreData(stores))
  }
  
  if (isLoading) {
    return <h1>getting Stores...</h1>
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