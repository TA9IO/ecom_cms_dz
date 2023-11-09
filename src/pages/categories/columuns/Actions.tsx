import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileEdit, Trash } from "lucide-react"
import { toast } from '@/components/ui/use-toast'
import { useTranslation } from "react-i18next"
import { Row } from "@tanstack/react-table"
import { Category } from "@/app/features/categories/categoriesSlice"


export function DeleteHeader() {
  const { t } = useTranslation()

  return t('categories.header.delete')
}
export function EditHeader() {
  const { t } = useTranslation()

  return t('categories.header.edit')

}


export function EditActionsCell(row: Row<Category>) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{t('categories.header.edit')}
          <FileEdit size={15} className="ms-2" />
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t("categories.row.actions.edit.title")}</DialogTitle>
          <DialogDescription>
            {t("categories.row.actions.edit.description")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex flex-wrap items-center gap-4">
            <Label htmlFor="name" className="text-right">
            {t("categories.row.actions.edit.name")}
            </Label>
            <Input
              id="name"
              defaultValue="Pedro Duarte"
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{t("categories.row.actions.edit.save")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
export function DeleteActionsCell({id}) {
  const { t } = useTranslation()

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <Trash size={15} className="ms-0" />

        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("categories.row.actions.delete.title")}</AlertDialogTitle>
          <AlertDialogDescription>
          {t("categories.row.actions.delete.description")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rtl:me-2">Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            // className="me-2"
            onClick={() => {

              toast({
                description: t("categories.row.actions.delete.toast")
              })
            }}
          >
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}


