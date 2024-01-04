import { useGetStoresQuery } from "@/app/features/stores/storeApiSlice"
import { Store, setStoreData } from "@/app/features/stores/storeSlice"
import { useAppDispatch } from "@/app/hooks"
import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Loader from "@/pages/createStore/Loader"
import Loder from "@/pages/createStore/Loader"
import NoStores from "@/pages/createStore/NoStores"
import StoresList from "@/pages/createStore/StoresList"
import { ChevronLeft, ChevronRight, Search, StoreIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

function SelectStore() {

  const { data: stores, isLoading, } = useGetStoresQuery('');
  const dispatch = useAppDispatch()
  const { t, i18n } = useTranslation()
  if (stores && stores.length != 0) {
    dispatch(setStoreData(stores))
  }

  return (
    <div className="h-screen pt-10">
      <div className="fixed top-0">
        <LanguageToggle />
        <ModeToggle />
      </div>
      <div className="relative rounded-xl mx-auto max-w-2xl h-[80vh] sm:px-6 lg:px-6 border-2">
        <div className={`opacity-50 -z-50 max-w-[1600px] w-full rounded-full h-[366px] bg-gradient-to-b from-transparent from-0% via-90% to-100% via-transparent dark:via-indigo-700 to-transparent absolute bg-opacity-30 left-1/2 -translate-x-1/2 top-[-300px] blur-[100px]`} />

        <h1 className=" flex justify-center py-4 text-xl">
          Switched to another store
        </h1>
        {
          isLoading ? (
            <Loader />
          ) : (
            stores && stores.length === 0 ? <NoStores /> : <StoresList stores={stores} />
          )
        }


      </div>

    </div>

  )
}





export default SelectStore