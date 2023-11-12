import { useCreateCtaegoryMutation } from "@/app/features/categories/categoriesApiSlice"
import { useAppSelector } from "@/app/hooks"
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
import { toast } from "@/components/ui/use-toast"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, PlusCircleIcon } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { z } from "zod"

export function CreateCategoryDialog() {
  const [modalOpen, setModalOpen] = useState(false)
  const [createCategory, { isLoading }] = useCreateCtaegoryMutation()
  const store = useAppSelector(state => state.store.selectedStore.id)
  

  const { t } = useTranslation()
  const formSchema = z.object({
    name: z.string().min(3).max(20),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {

    console.log(values, store)

    try {
      const category = await createCategory({...values, store}).unwrap()
      setModalOpen(false)
      console.log(category)
    } catch (error) {

      console.log(error)

      // toast({
      //   variant: "destructive",
      //   duration: 2000,
      //   title: `${t("login.failedLoginToast.title")} 🔒🚫`, // Translate the title
      //   description: t("login.failedLoginToast.description"), // Translate the description
      //   // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      // });
    }

  }
  return (
    <Dialog open={Number(modalOpen) + Number(isLoading) == 2 || isLoading || modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>
        <Button className="mb-4" variant="outline">{t("categories.createCategory.title")} <PlusCircleIcon size={25} className="ps-2" /></Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t("categories.createCategory.title")}</DialogTitle>
          <DialogDescription>
            {t("categories.createCategory.description")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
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
                      <Input placeholder={t("categories.createCategory.name")} {...field} />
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
                        {t("categories.createCategory.createButton")}
                      </>
                    )
                      : t("categories.createCategory.createButton")

                  }
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )

}





