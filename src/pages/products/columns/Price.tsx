import { useTranslation } from "react-i18next"

export function PriceHeader() {

    const { t } = useTranslation()
    return (
        t("products.header.price")

    )
}
