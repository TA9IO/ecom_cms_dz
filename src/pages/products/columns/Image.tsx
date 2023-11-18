import { useTranslation } from "react-i18next"

export function ImageHeader() {

const {t} = useTranslation()
  return (
    t("products.header.image")

  )
}

