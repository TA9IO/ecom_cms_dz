import { useTranslation } from "react-i18next"

export function WilayaHeader() {

const {t} = useTranslation()
  return (
    t('orders.header.wilaya')

  )
}
