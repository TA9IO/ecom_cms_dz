import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useTranslation } from "react-i18next"

export function ProductsHeader() {
    const { t } = useTranslation()

    return (
        <div>
            {t("brands.header.products")}
        </div>
    )
}
export function ProductsCell() {
    const { t } = useTranslation()

    return (
        <Button variant="link" className="px-0" >{t("brands.row.viewProducts")}<ExternalLink size={25} className="ps-2" /></Button>
    )
}
