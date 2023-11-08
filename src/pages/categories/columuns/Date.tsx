import { useTranslation } from "react-i18next"

export function DateHeader() {
  const {t} = useTranslation()

  return (
    t("categories.header.date")
  )
}
