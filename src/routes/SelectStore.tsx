import { useGetStoresQuery } from "@/app/features/stores/storeApiSlice"
import { Store, setStoreData } from "@/app/features/stores/storeSlice"
import { useAppDispatch } from "@/app/hooks"
import LanguageToggle from "@/components/language-toggle"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, ChevronRight, Search, StoreIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

function SelectStore() {

  const { data: stores, isLoading, } = useGetStoresQuery('');
  const dispatch = useAppDispatch()
  const {t, i18n} = useTranslation()
  if (stores && stores.length != 0) {
    dispatch(setStoreData(stores))
  }

  return (
    <>
      <div className="fixed bottom-0 z-50">

        <ModeToggle />
        <LanguageToggle className='' />
      </div>
      <div
        className="fixed inset-0 z-10 overflow-y-auto p-4 sm:p-6 md:p-20"
        role="dialog"
        aria-modal="true"
      >

        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-25 transition-opacity"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-3xl transform divide-y divide-gray-100 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition-all">

          <div className="flex divide-x divide-gray-100 min-h-[370px]">
            {
              isLoading ? <div className="flex flex-row gap-2 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ">
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce"></div>
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.5s]"></div>
              </div> : <>
                <div className="max-h-96 min-w-0 flex-auto scroll-py-4 overflow-y-auto px-6 py-4 sm:h-96">
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400" />
                    <Input
                      type="text"
                      className="h-12 w-full border-none bg-transparent mb-2 ps-11 pe-4 text-gray-800 placeholder-gray-400 focus:ring-0 sm:text-sm"
                      placeholder={`${t("selectStore.search")}...`}

                    /> 
                  </div>



                  {isLoading ? (
                    // Display "Loading..." while data is loading
                    <div className="flex flex-row gap-2 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ">
                      <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce"></div>
                      <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.3s]"></div>
                      <div className="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:-.5s]"></div>
                    </div>
                  ) : stores && stores.length === 0 ? (
                    // Display "No Data..." when the array is empty
                    /* Empty state, show/hide based on command palette state */
                    <div className="py-14 px-6 text-center text-sm sm:px-14">
                      {/* Heroicon name: outline/users */}
                      <StoreIcon
                        className="mx-auto h-6 w-6 text-gray-400"

                      />
                      <p className="mt-4 font-semibold text-gray-900">No stores found</p>
                      <p className="mt-2 text-gray-500">
                        You currently have no stores. Create a store now!
                      </p>
                      <Button asChild className="mt-3 text-black border-black border-[1px] dark:hover:border-none" variant="ghost" >
                        <Link to='/create-store'>Create Store</Link>
                      </Button>
                    </div>
                  ) : (
                    // Display "Yes Data" when data is available
                    <ul
                      className="-mx-2 text-sm text-gray-700 flex justify-start items-center flex-wrap "
                      id="options"
                      role="listbox"
                    >

                      {stores?.map((store: Store) => {
                        const { name, description, id } = store;
                        return (
                          /* Active: "bg-gray-100 text-gray-900" */
                          <Link to={`/dashboard/${id.toString()}/analytics`} className="mb-2 w-[50%]  group cursor-pointer flex flex-wrap select-none items-center rounded-md p-2 hover:bg-gray-100 hover:text-gray-900 hover:shadow-[0_3px_10px_rgb(0,0,0,0.2)]">
                            <img
                              src="https://i.redd.it/meula3lmfce81.jpg"
                              alt=""
                              className="h-6 w-6 flex-none rounded-full"
                            />
                            <span className="ms-3 flex-auto truncate">{name}</span>
                            {/* Not Active: "hidden" */}
                            {/* Heroicon name: solid/chevron-right */}
                            {
                          
                              i18n.dir() === "ltr" ? <ChevronRight className="ms-3 hidden h-5 w-5 flex-none text-gray-400 group-hover:block group-hover:text-gray-900" />
                                : <ChevronLeft className="ms-3 hidden h-5 w-5 flex-none text-gray-400 group-hover:block group-hover:text-gray-900" />

                            }
                            <div className="w-full ps-9 text-gray-500 text-xs">
                              {description.length > 35
                                ? description.slice(0, 35) + '...'
                                : description
                              }
                            </div>
                          </Link>
                        );
                      })}
                    </ul>
                  )}

                </div>

              </>
            }
          </div>

        </div>
      </div>
    </>

  )
}

export default SelectStore