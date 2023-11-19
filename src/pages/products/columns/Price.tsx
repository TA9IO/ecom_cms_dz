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
export function PriceHeader() {

    const { t } = useTranslation()
    return (
        t("products.header.price")

    )
}


export function PriceRow({ id, price }) {
    const { t } = useTranslation()
    const [editProduct, { isLoading }] = useEditProductMutation()
  
    const formSchema = z.object({
      price: z.coerce.number().min(1, {
        message: "Invalid price value. Please enter a price between 1DA and 10,000,000DA"
      }).max(10_000_000, {
        message: "Invalid price value. Please enter a price between 1DA and 10,000,000DA"
      }).refine((_) => _ !== price, {
        message: `${t("products.row.editPrice.updatePriceSame")} 🤷`
      }),
    });
  
    const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        price,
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
          title: `${t("products.row.editPrice.editPriceSuccess")} ✅`, // Translate the title
          // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
        });
      } catch (error) {
  
        toast({
          variant: "destructive",
          duration: 2000,
          title: `${t("products.row.editPrice.editPriceError")} ⚠️`, // Translate the title
  
          // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
        });
  
      }
  
    }
    // console.log({ modalOpen })
    return (
      <Dialog open={Number(modalOpen) + Number(isLoading) == 2 || isLoading || modalOpen} onOpenChange={setModalOpen}>
        <DialogTrigger asChild>
          <Button className="px-0" onClick={() => setModalOpen(true)} variant="link">
            {price} DZD
          </Button>
        </DialogTrigger>
  
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{t("products.row.editPrice.title")}</DialogTitle>
            <DialogDescription>
              {t("products.row.editPrice.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex flex-wrap items-center gap-4">
  
  
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
  
                          {t("products.row.editPrice.name")}
                        </FormLabel>
                        <FormControl>
                          <Input type="number" placeholder={price}   {...field} />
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
                            {t("products.row.editPrice.save")}
                          </>
                        )
                          : t("products.row.editPrice.save")
  
  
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