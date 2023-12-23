import { NavLink } from 'react-router-dom'
import { NAVIGATION_DATA } from './navigation-data'
import { useTranslation } from 'react-i18next'

function NavigationMobile() {
    const { t } = useTranslation()

    return (

        <div className="mt-5 flex-1 h-0 overflow-y-auto">
            <nav className="px-2 space-y-1">

                {
                    NAVIGATION_DATA.map((item) => {
                        const { href, label, icon: Icon } = item

                        return (
                            <NavLink
                                to={href}
                                className={({ isActive }) =>
                                    `hover:bg-orange-50 dark:hover:bg-slate-900  bg-background text-foreground group flex items-center px-2 py-2 text-base font-medium rounded-md ${isActive ? "text-red-500" : ""}`
                                }
                            
                            >
                                <Icon

                                    className="text-gray-500 me-4 flex-shrink-0 h-6 w-6"
                                />

                                {t(`navigation.${label}`)}
                            </NavLink>
                        )
                    })
                }
            </nav>
        </div>

    )
}

export default NavigationMobile