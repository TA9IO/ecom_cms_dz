import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";


import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { HelpCircle, Infinity } from "lucide-react";
import { Switch } from "@radix-ui/react-switch";


function OrderShipping({ form }) {
  const { t } = useTranslation()

  const values = [
    {
      fieldName: "wilaya",
      type: "text",
      label: t('createOrder.shippingInfo.city.label'),
      placeholder: t('createOrder.shippingInfo.city.placeholder'),
      description: t('createOrder.shippingInfo.city.description'),
    },
    {
      fieldName: "municipality",
      type: "text",
      label: t('createOrder.shippingInfo.municipality.label'),
      placeholder: t('createOrder.shippingInfo.municipality.placeholder'),
      description: t('createOrder.shippingInfo.municipality.description'),
    },

  ];

  return (
    <>
      <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">

        {values.map((value) => {
          const { fieldName, label, placeholder, type, description } = value

          return (
            <FormField
              key={fieldName}
              control={form.control}
              name={fieldName}
              render={({ field }) => (
                <FormItem className="mt-6" >
                  <FormLabel className="capitalize flex justify-start items-center py-1" >{label}
                    {/* <Button className="rounded-full h-3 w-3 p-0 ms-2" ></Button> */}
                    <TooltipProvider delayDuration={0}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <HelpCircle size={15} className="ms-2 cursor-pointer" />

                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{description}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </FormLabel>

                  <FormControl>
                    <Input
                      placeholder={placeholder}
                      {...field}
                      type={type}

                    />
                  </FormControl>
                  {/* You can add additional elements like FormDescription and FormMessage here */}
                  {/* <FormDescription>{description}</FormDescription> */}
                  <FormMessage />
                </FormItem>
              )}
            />
          )
        })}

      </div>
      <FormField
        control={form.control}
        name={"shippingPrice"}

        render={({ field }) => (
          <FormItem className="mt-4" >
            <FormLabel className="capitalize">{t('createOrder.shippingInfo.shipping.label')}</FormLabel>
            <FormControl>
              <Input
                placeholder={t('createOrder.shippingInfo.shipping.placeholder')}
                {...field}
                type="number"
                disabled={form.watch('infiniteStorage')}
                value={form.watch('infiniteStorage') ? "" : field.value}

              />
            </FormControl>
            {/* You can add additional elements like FormDescription and FormMessage here */}
            <FormDescription>{t('createOrder.shippingInfo.shipping.description')}</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </>
  )
}

export default OrderShipping