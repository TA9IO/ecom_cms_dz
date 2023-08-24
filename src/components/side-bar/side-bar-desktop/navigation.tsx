import { Home, User } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

import { cn } from "@/lib/utils"
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'


function Navigation() {
    return (
        <div className="flex flex-1 flex-col overflow-y-auto">
            <nav className="flex-1 space-y-1 px-2 py-4">
                {/* Current: "bg-gray-900 text-white", Default: "text-gray-300 hover:bg-gray-700 hover:text-white" */}
                <NavLink
                    to="/"
                    className="group flex items-center rounded-md px-2 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                    <Home className="me-3 h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-300" />
                    Dashboard
                </NavLink>
                <NavLink
                    to="orders"
                    className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-2 py-2 text-base font-medium rounded-md"
                >
                    <User className="me-3 h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-300" />
                    Team
                </NavLink>
            </nav>
        </div>
    )
}

export default Navigation