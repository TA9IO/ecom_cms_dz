import { useTranslation } from "react-i18next"

export function NameHeader() {

  const { t } = useTranslation()
  return (
    <div>
      {t("brands.header.name")}
    </div>
  )
}
export function NameRow() {
  return (
    "Name"
  )
}
