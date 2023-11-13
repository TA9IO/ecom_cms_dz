import { useDeleteCategoryMutation, useEditCategoryMutation } from "@/app/features/categories/categoriesApiSlice"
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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { ToastAction } from "@/components/ui/toast"
import { toast } from '@/components/ui/use-toast'
import { zodResolver } from "@hookform/resolvers/zod"
import { FileEdit, Loader2, Trash } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { z } from "zod"


export function DeleteHeader() {
  const { t } = useTranslation()

  return t('categories.header.delete')
}
export function EditHeader() {
  const { t } = useTranslation()

  return t('categories.header.edit')

}


export function EditActionsCell({ id, name }) {
  const { t } = useTranslation()
  const [editCategory, { isLoading }] = useEditCategoryMutation()

  const formSchema = z.object({
    name: z.string().min(3).max(20).refine((_) => _ !== name, {
      message: `${t("categories.row.actions.edit.updateCategorySameName")} 🤷`
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name,
    },
  });
  const [modalOpen, setModalOpen] = useState(false)

  const onSubmit = async (values: z.infer<typeof formSchema>) => {

    

    try {
      const edited = await editCategory({ id, ...values }).unwrap()
      setModalOpen(false)
      toast({
        variant: "default",
        duration: 2000,
        title: `${t("categories.row.actions.edit.editCategorySuccess")} ✅`, // Translate the title
        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });
    } catch (error) {

      toast({
        variant: "destructive",
        duration: 2000,
        title: `${t("categories.row.actions.edit.editCategoryError")} ⚠️`, // Translate the title

        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });

    }

  }
  // console.log({ modalOpen })
  return (
    <Dialog open={Number(modalOpen) + Number(isLoading) == 2 || isLoading || modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => setModalOpen(true)} variant="outline">
          {t('categories.header.edit')}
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


            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>

                        {t("categories.row.actions.edit.name")}
                      </FormLabel>
                      <FormControl>
                        <Input placeholder={name} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter className="mt-6">

                  <Button

                    type="submit"
                    disabled={isLoading}
                  >
                    {
                      isLoading ? (
                        <>
                          <Loader2 className="me-2 h-4 w-4 animate-spin" />
                          {t("categories.row.actions.edit.save")}
                        </>
                      )
                        : t("categories.row.actions.edit.save")


                    }
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </div>
        </div>

      </DialogContent>
    </Dialog>
  )
}
export function DeleteActionsCell({ id }) {
  const { t } = useTranslation()
  const [deleteCategory, {isLoading}] = useDeleteCategoryMutation()
  const [modalOpen, setModalOpen] = useState(false)
  return (
    <AlertDialog open={modalOpen} onOpenChange={setModalOpen} >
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
          <AlertDialogCancel disabled={isLoading} className="rtl:me-2">
            {t("categories.row.actions.delete.cancel")}
          </AlertDialogCancel>
          <Button
            variant="destructive"
            disabled={isLoading}
            className="me-2"
            onClick={
            async () => {

              try {
                const deleted = await deleteCategory(id).unwrap()

                console.log(deleted)
                setModalOpen(false)
                toast({
                  variant: "default",
                  duration: 1000,
                  title: `${t("categories.row.actions.delete.deleteCategorySuccess", {id: deleted.name})} ✅`, // Translate the title
                  // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                });
              } catch (error) {
                console.log(error)
                setModalOpen(false)
                

                toast({
                  variant: "destructive",
                  duration: 3000,
                  // title: `${t("categories.row.actions.delete.deleteCategoryError")} 🚫`, // Translate the title
                  title: JSON.stringify(error) // Translate the title
                  // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                });

              }

            }}
          >
            {isLoading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
          
            {t("categories.row.actions.delete.confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}


