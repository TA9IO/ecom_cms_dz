import { useTranslation } from "react-i18next"

export function StockHeader() {

const {t} = useTranslation()
  return (
    t("products.header.stock")

  )
}
