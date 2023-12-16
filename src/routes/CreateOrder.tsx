import { OrderStatus, useCreateOrderMutation } from "@/app/features/orders/ordersApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { toast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

import SectionHeader from "@/components/ui/section-header";
import { Separator } from "@/components/ui/separator";
import OrderInfo from "@/pages/createOrder/OrderInfo";
import OrderNote from "@/pages/createOrder/OrderNote";
import OrderShipping from "@/pages/createOrder/OrderShipping";
import OrderStatusSelect from "@/pages/createOrder/OrderStatus";
import OrderProduct from "@/pages/createOrder/OrderProduct";

function CreateOrder() {
  const formSchema = z.object({
    status: z.nativeEnum(OrderStatus),
    clientNumber: z.string().refine((value) => /^(05|06|07)[0-9]{8}$/.test(value), {
      message: 'Please enter a valid Algerian phone number starting with 05, 06, or 07',
    }),
    clientName: z.string().min(3),
    municipality: z.string().min(3),
    wilaya: z.string().min(3),
    note: z.string().optional(),
    shippingPrice: z.coerce.number().min(0),
    freeShipping: z.boolean(),
    product: z.string().uuid(),

  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      status: OrderStatus.ORDER_PLACED,
      clientNumber: '',
      clientName: '',
      wilaya: '',
      municipality: '',
      note: '',
      shippingPrice: 0,
      freeShipping: false,
      product: ""
    },
  });




  const { t } = useTranslation()

  // Add more fields as needed based on your defaultValues structure
  const [createOrder, { isLoading }] = useCreateOrderMutation()
  const store = useAppSelector(state => state.store.selectedStore.id)
  const navigate = useNavigate()

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values)


    try {
      const productData = await createOrder({
        ...values,
        store,
      }).unwrap()
      toast({
        variant: "default",
        duration: 2000,
        title: `${t('createOrder.submitButton.toast.success.title')} 👌`, // Translate the title
        description: t('createOrder.submitButton.toast.success.description'), // Translate the description
        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });

      navigate("/")

      console.log(productData)
    } catch (error) {
      console.log(error)

      toast({
        variant: "destructive",
        duration: 2000,
        title: `${t('createOrder.submitButton.toast.error.title')} 🚫`, // Translate the title
        description: t('createOrder.submitButton.toast.error.description'), // Translate the description

        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });

    }
  }
  console.log(form.getFieldState('product'))

  return (
    <div>
      <h1 className="flex justify-center text-4xl uppercase"> Create Order </h1>
      <div className="max-w-2xl mx-auto pt-16 pb-12 lg:max-w-7xl ">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="lg:grid lg:grid-cols-5 lg:gap-x-12 xl:gap-x-16">

            <div className="lg:col-span-3" >
              {/* <button onClick={() => toast({
                title: JSON.stringify(formSchema.parse(form))
              })} >yooooo</button> */}
              <SectionHeader classes="text-2xl mb-4">{t('createOrder.orderInfo.header')}</SectionHeader>
              <OrderInfo form={form} />

              <Separator className="my-8" />

              <SectionHeader classes="text-2xl mb-4">{t('createOrder.orderStatus.header')}</SectionHeader>
              <OrderStatusSelect form={form} />

              <Separator className="my-8" />

              <SectionHeader classes="text-2xl mb-4">{t('createOrder.orderNote.header')}</SectionHeader>
              <OrderNote form={form} />
            </div>
            <div className="mt-10 lg:mt-0 lg:col-span-2">
              <SectionHeader classes="text-2xl mb-4">{t('createOrder.shippingInfo.header')}</SectionHeader>
              <OrderShipping form={form} />

              <Separator className="my-8" />

              <SectionHeader classes="text-2xl mb-4">{t('createOrder.productSelect.header')}</SectionHeader>
              <OrderProduct form={form} />

            </div>

            <Button
              disabled={isLoading}
              type="submit"
              className="lg:col-span-full mt-8 600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium hover:700 focus:ring-offset-gray-50 w-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              {
                isLoading
                  ?
                  <><Loader2 className="me-2 h-4 w-4 animate-spin" />{t('createOrder.submitButton.button')} 👌</>
                  :
                  <>
                  {t('createOrder.submitButton.button')} 👌
                  </>
              }
            </Button>

          </form>
        </Form>
      </div>
    </div>
  )
}

export default CreateOrder