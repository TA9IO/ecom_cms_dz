import { useTranslation } from "react-i18next"

export function NameHeader() {

const {t} = useTranslation()
  return (
    t("categories.header.name")

  )
}
export function NameRow() {
  return (
    "Name"
  )
}
