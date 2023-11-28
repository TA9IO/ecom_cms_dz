import { Button } from "@/components/ui/button";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { HelpCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

function FromStorageDetails({ form }) {

    const { t } = useTranslation()
    const values = [
        {
            fieldName: "SKU",
            type: "text",
            label: t('createProduct.storageDetailsForm.sku.label'),
            placeholder: t('createProduct.storageDetailsForm.sku.placeholder'),
            description: t('createProduct.storageDetailsForm.sku.description'),
        },
        {
            fieldName: "barcode",
            type: "text",
            label: t('createProduct.storageDetailsForm.barcode.label'),
            placeholder: t('createProduct.storageDetailsForm.barcode.placeholder'),
            description: t('createProduct.storageDetailsForm.barcode.description'),
        },
        {
            fieldName: "weight",
            type: "number",
            label: t('createProduct.storageDetailsForm.weight.label'),
            placeholder: t('createProduct.storageDetailsForm.weight.placeholder'),
            description: t('createProduct.storageDetailsForm.weight.description'),
        },
    ];

    return (
        <>
            {
                values.map((input) => {
                    const { fieldName, label, placeholder, type, description } = input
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
                })
            }
        </>
    )
}

export default FromStorageDetails