import { Home, Store, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

function NavigationMobile() {
    return (

        <div className="mt-5 flex-1 h-0 overflow-y-auto">
            <nav className="px-2 space-y-1">
                <NavLink
                    to="/"
                    className="hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <Home

                        className="text-gray-500 mr-4 flex-shrink-0 h-6 w-6"
                    />

                    Dashboard
                </NavLink>
                <NavLink
                    to="orders"
                    className="hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <User className="me-3 h-6 w-6 flex-shrink-0 text-gray-500" />
                    Team
                </NavLink>
                <NavLink
                    to="/create-store"
                    className="hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <Store className="me-3 h-6 w-6 flex-shrink-0 text-gray-500" />
                    create store
                </NavLink>
                <NavLink
                    to="products"
                    className="hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <Store className="me-3 h-6 w-6 flex-shrink-0 text-gray-500" />
                    Products
                </NavLink>

            </nav>
        </div>

    )
}

export default NavigationMobile