import { Menu, Search } from 'lucide-react'
import LanguageToggle from '../language-toggle'
import { ModeToggle } from '../mode-toggle'

function HeaderNav() {
    return (
        <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white shadow">
            <button
                type="button"
                className="cursor-pointer px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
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
                <div className="ms-4 flex items-center md:ms-6">
                    <LanguageToggle className={"ms-2 me-3"} />
                    <ModeToggle />
                    {/* Profile dropdown */}
                    <div className="ms-3 relative">
                        <div>
                            <button
                                type="button"
                                className="max-w-xs bg-white flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                id="user-menu-button"
                                aria-expanded="false"
                                aria-haspopup="true"
                            >
                                <span className="sr-only">Open user menu</span>
                                <img
                                    className="h-8 w-8 rounded-full"
                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                    alt=""
                                />
                            </button>
                        </div>
                        {/*
        Dropdown menu, show/hide based on menu state.

        Entering: "transition ease-out duration-100"
          From: "transform opacity-0 scale-95"
          To: "transform opacity-100 scale-100"
        Leaving: "transition ease-in duration-75"
          From: "transform opacity-100 scale-100"
          To: "transform opacity-0 scale-95"
      */}

                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeaderNav