import { useTranslation } from "react-i18next"

export function NameHeader() {

const {t} = useTranslation()
  return (
    t("products.header.name")

  )
}
export function NameRow() {
  return (
    "Name"
  )
}
