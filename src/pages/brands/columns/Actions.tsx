import { useDeleteBrandMutation, useEditBrandMutation } from "@/app/features/brands/brandsApiSlice"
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
import { toast } from '@/components/ui/use-toast'
import { zodResolver } from "@hookform/resolvers/zod"
import { FileEdit, Loader2, Trash } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { z } from "zod"


export function DeleteHeader() {
  const { t } = useTranslation()

  return t("brands.header.delete")
}
export function EditHeader() {
  const { t } = useTranslation()

  return t("brands.header.edit")

}


export function EditActionsCell({ id, name }) {
  const { t } = useTranslation()
  const [editBrand, { isLoading }] = useEditBrandMutation()

  const formSchema = z.object({
    name: z.string().min(3).max(20).refine((_) => _ !== name, {
      message: `${t("brands.row.actions.edit.updateBrandSameName")} 🤷`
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
    //@
      const edited = await editBrand({ id, ...values }).unwrap()
      setModalOpen(false)
      toast({
        variant: "default",
        duration: 2000,
        title: `${t("brands.row.actions.edit.editBrandSuccess")} ✅`, // Translate the title
        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });
    } catch (error) {

      toast({
        variant: "destructive",
        duration: 2000,
        title: `${t("brands.row.actions.edit.editBrandError")} ⚠️`, // Translate the title

        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });

    }

  }
  // console.log({ modalOpen })
  return (
    <Dialog open={Number(modalOpen) + Number(isLoading) == 2 || isLoading || modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => setModalOpen(true)} variant="outline">
          {t('brands.header.edit')}
          <FileEdit size={15} className="ms-2" />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t("brands.row.actions.edit.title")}</DialogTitle>
          <DialogDescription>
            {t("brands.row.actions.edit.description")}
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

                        {t("brands.row.actions.edit.name")}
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
                          {t("brands.row.actions.edit.save")}
                        </>
                      )
                        : t("brands.row.actions.edit.save")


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
  const [deleteBrand, {isLoading}] = useDeleteBrandMutation()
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
          <AlertDialogTitle>{t("brands.row.actions.delete.title")}</AlertDialogTitle>
          <AlertDialogDescription className="leading-6">
            {t("brands.row.actions.delete.description")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading} className="rtl:me-2">
            {t("brands.row.actions.delete.cancel")}
          </AlertDialogCancel>
          <Button
            variant="destructive"
            disabled={isLoading}
            className="me-2"
            onClick={
            async () => {

              try {
                const deleted = await deleteBrand(id).unwrap()

                console.log(deleted)
                setModalOpen(false)
                toast({
                  variant: "default",
                  duration: 1000,
                  title: `${t("brands.row.actions.delete.deleteBrandSuccess", {id: deleted.name})} ✅`, // Translate the title
                  // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                });
              } catch (error) {
                console.log(error)
                setModalOpen(false)
                

                toast({
                  variant: "destructive",
                  duration: 3000,
                  title: JSON.stringify(error) // Translate the title
                  // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                });

              }

            }}
          >
            {isLoading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
          
            {t("brands.row.actions.delete.confirm")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}


