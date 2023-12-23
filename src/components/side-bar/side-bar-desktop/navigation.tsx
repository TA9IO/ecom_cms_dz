import { NavLink } from 'react-router-dom'
import { NAVIGATION_DATA } from '../side-bar-mobile/navigation-data'
import { useTranslation } from 'react-i18next'



function Navigation() {
    const { t } = useTranslation()

    return (
        <div className="flex flex-1 flex-col overflow-y-auto">
            <nav className="flex-1 space-y-1 px-2 py-4">
                {/* Current: "bg-gray-900 text-white", Default: "text-gray-300 hover:bg-gray-700 hover:text-white" */}

                {
                    NAVIGATION_DATA.map((item) => {
                        const { href, label, icon: Icon } = item

                        return (
                            <NavLink
                                to={href}
                                key={label}
                                className={({ isActive }) =>
                                `hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md ${isActive ? " border-s-4 border-zinc-500 bg-orange-50 dark:bg-slate-900 " : ""} `
                                    
                                }
                            >
                                <Icon className="text-gray-500 me-4 flex-shrink-0 h-6 w-6" />
                                {t(`navigation.${label}`)}
                            </NavLink>
                        )
                    })
                }
                

            </nav>
        </div>
    )
}

export default Navigation