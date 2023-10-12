import { Menu } from 'lucide-react'
import LanguageToggle from '../language-toggle'
import { ModeToggle } from '../mode-toggle'
import { UserNav } from './user-nav'
import { ComboboxDemo } from '../store-toggle'
function HeaderNav() {
    const theme = localStorage.getItem("vite-ui-theme")
    return (
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 border-b-[1px]">
            <button
                type="button"
                className="cursor-pointer px-4 border-e border-gray-800 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
            >
                <span className="sr-only">Open sidebar</span>
                {/* Heroicon name: outline/menu-alt-2 */}
                <Menu className='cursor-pointer ' size={25} />
            </button>
            <div className="flex-1 px-4 flex justify-end">
                {/** 
                 <div className="flex-1 flex">
                    <form className="w-full flex md:ms-0" action="#" method="GET">
                        <label htmlFor="search-field" className="sr-only">
                            Search
                        </label>
                        <div className="relative w-full text-gray-500 focus-within:text-gray-600">
                            <div className="absolute inset-y-0 left-0 flex items-center pointer-events-none">
                                <Search size={20} />
                            </div>
                            <input
                                id="search-field"
                                className="block w-full h-full ps-8 pr-3 py-2 border-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-0 focus:border-transparent sm:text-sm"
                                placeholder="Search"
                                type="search"
                                name="search"
                            />
                        </div>
                    </form>
                </div>
**/}
                <div className="flex-1 flex items-center">
                <div className="flex h-16 flex-shrink-0 items-center">
                <img
                    className="h-8 w-auto"
                    src='https://www.freepnglogos.com/uploads/comcast-png-logo/red-xfinity-png-logo-9.png'
                    alt="Workflow"
                />
            </div>
                </div>
                <div className="ms-4 flex items-center md:ms-6">
                    <LanguageToggle className={"ms-2 me-3"} />
                    <ModeToggle />
                    <UserNav />

                    {/* Profile dropdown */}

                </div>
            </div>
        </div>
    )
}

export default HeaderNav