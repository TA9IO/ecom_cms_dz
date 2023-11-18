import { Button } from "@/components/ui/button"
import { FileEdit } from "lucide-react"
import { useTranslation } from "react-i18next"

export function EditHeader() {

const {t} = useTranslation()
  return (
    t("products.header.edit")

  )
}
export function EditCell({id}) {

const {t} = useTranslation()
  return (
    <Button onClick={() => console.log(id)} variant="outline" className="capitalize" >
      {t('products.header.edit')}
      <FileEdit size={15} className="ms-2" />
    </Button>

  )
}
