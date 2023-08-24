import { Home, User } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

function NavigationMobile() {
    return (

        <div className="mt-5 flex-1 h-0 overflow-y-auto">
            <nav className="px-2 space-y-1">
                <NavLink
                    to="/"
                    //className="bg-gray-900 text-white group flex items-center px-2 py-2 text-base font-medium rounded-md"
                    className="bg-gray-100 text-gray-900 group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <Home
                    
                    //className="me-3 h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-300" 
                    className="text-gray-500 mr-4 flex-shrink-0 h-6 w-6" 
                    />

                    Dashboard
                </NavLink>
                <NavLink
                    to="orders"
                    className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-base font-medium rounded-md"                                >
                    <User className="me-3 h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-300" />
                    Team
                </NavLink>

            </nav>
        </div>

    )
}

export default NavigationMobile