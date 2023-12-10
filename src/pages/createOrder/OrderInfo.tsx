import {
    FormControl,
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
import { HelpCircle } from "lucide-react";

function OrderInfo({ form }) {
    const { t } = useTranslation()

    const values = [
        {
            fieldName: "clientName",
            type: "text",
            label: t('createOrder.orderInfo.clientName.label'),
            placeholder: t('createOrder.orderInfo.clientName.placeholder'),
            description: t('createOrder.orderInfo.clientName.description'),
        },
        {
            fieldName: "clientNumber",
            type: "tel",
            label: t('createOrder.orderInfo.clientTel.label'),
            placeholder: t('createOrder.orderInfo.clientTel.placeholder'),
            description: t('createOrder.orderInfo.clientTel.description'),
        },

    ];
    return (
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
    )
}

export default OrderInfo