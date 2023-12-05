import { useEditProductMutation } from "@/app/features/products/productsApiSlice"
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
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { z } from "zod"


export function NameHeader() {

  const { t } = useTranslation()
  return (
    t("products.header.name")

  )
}


export function NameRow({ id, name }) {
  const { t } = useTranslation()
  const [editProduct, { isLoading }] = useEditProductMutation()

  const formSchema = z.object({
    name: z.string().min(5).max(50).refine((_) => _ !== name, {
      message: `${t("products.row.editName.updateProductSameName")} 🤷`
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
      const edited = await editProduct({ id, ...values }).unwrap()
      console.log(edited)
      setModalOpen(false)
      toast({
        variant: "default",
        duration: 2000,
        title: `${t("products.row.editName.editProductSuccess")} ✅`, // Translate the title
        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });
    } catch (error) {

      toast({
        variant: "destructive",
        duration: 2000,
        title: `${t("products.row.editName.editProductError")} ⚠️`, // Translate the title

        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });

    }

  }
  // console.log({ modalOpen })
  return (
    <Dialog open={Number(modalOpen) + Number(isLoading) == 2 || isLoading || modalOpen} onOpenChange={setModalOpen}>
      <DialogTrigger asChild>
        <Button className="px-0" onClick={() => setModalOpen(true)} variant="link">
          {name.length > 15
            ? `${name.substring(0, 20)}...`
            : name}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{t("products.row.editName.title")}</DialogTitle>
          <DialogDescription>
            {t("products.row.editName.description")}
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

                        {t("products.row.editName.name")}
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
                          {t("products.row.editName.save")}
                        </>
                      )
                        : t("products.row.editName.save")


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
