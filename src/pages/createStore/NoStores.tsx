import { Button } from "@/components/ui/button"
import { StoreIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

function NoStores() {

    const { t } = useTranslation()

    return (
        <div className="mt-20 py-14 px-6 text-center text-sm sm:px-14">
            {/* Heroicon name: outline/users */}
            <StoreIcon
                className="mx-auto h-6 w-6 text-gray-400"

            />
            <p className="mt-4 font-semibold">{t('selectStore.noStore.title')}</p>
            <p className="mt-2 opacity-80">
                {t('selectStore.noStore.description')}
            </p>
            <Button asChild className="mt-3 border-[1px] dark:hover:border-none" variant="ghost" >
                <Link to='/create-store'>{t('selectStore.noStore.button')}</Link>
            </Button>
        </div>
    )
}

export default NoStores