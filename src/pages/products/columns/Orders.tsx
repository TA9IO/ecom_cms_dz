import { useTranslation } from "react-i18next"

export function OrdersHeader() {

const {t} = useTranslation()
  return (
    t("products.header.orders")

  )
}
// export function NameRow() {
//   return (
//     "Name"
//   )
// }
