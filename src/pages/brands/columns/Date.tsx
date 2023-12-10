import { useTranslation } from "react-i18next"

export function DateHeader() {
  const {t} = useTranslation()

  return (
    <div>
      {t("brands.header.date")}
    </div>
  )
}
