import { Home, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'



function Navigation() {
    return (
        <div className="flex flex-1 flex-col overflow-y-auto">
            <nav className="flex-1 space-y-1 px-2 py-4">
                {/* Current: "bg-gray-900 text-white", Default: "text-gray-300 hover:bg-gray-700 hover:text-white" */}
                <NavLink
                    to="/"
                    className="hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <Home className="text-gray-500 me-4 flex-shrink-0 h-6 w-6" />
                    Dashboard
                </NavLink>
                <NavLink
                    to="/"
                    className="hover:bg-orange-50 bg-backgro dark:hover:bg-slate-900  text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md "
                >
                    <User className="text-gray-500 me-4 flex-shrink-0 h-6 w-6" />
                    User
                </NavLink>
                <NavLink
                    to="/create-store"
                    className="hover:bg-orange-50 bg-backgro dark:hover:bg-slate-900  text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md "
                >
                    <User className="text-gray-500 me-4 flex-shrink-0 h-6 w-6" />
                    create store
                </NavLink>
                <NavLink
                    to="products"
                    className="hover:bg-orange-50 bg-backgro dark:hover:bg-slate-900  text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md "
                >
                    <User className="text-gray-500 me-4 flex-shrink-0 h-6 w-6" />
                    Products
                </NavLink>
                
            </nav>
        </div>
    )
}

export default Navigation