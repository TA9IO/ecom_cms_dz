import { Phone, User } from "lucide-react"
import { useTranslation } from "react-i18next"

export function ClientDetailsHeader() {
    const {t} = useTranslation()
    return (
        <div>{t('orders.header.clientDetails')}</div>
    )
}
export function ClientDetailsCell({phone, name}) {
    return (
        <div className="capitalize">
            <div className="flex items-center gap-2" >
                <Phone size={15} />
                {phone}
            </div>
            <div className="flex items-center gap-2" >
                <User size={15} />
                {`${name.substring(0, 10)}...`}
            </div>

        </div>
    )
}
