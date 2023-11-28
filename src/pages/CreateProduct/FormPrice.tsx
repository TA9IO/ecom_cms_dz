import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";



function FormPrice({ form }) {

    const { t } = useTranslation()


    const values = [
        {
            fieldName: "price",
            type: "number",
            label: t('createProduct.price.price.label'),
            placeholder:  t('createProduct.price.price.placeholder'),
            description:  t('createProduct.price.price.description'),
            style: ""
        },
        {
            fieldName: "compareAtPrice",
            type: "number",
            label: t('createProduct.price.compareToPrice.label'),
            placeholder: t('createProduct.price.compareToPrice.placeholder'),
            description:  t('createProduct.price.compareToPrice.description'),
            style: "line-through"
        },
        {
            fieldName: "purchasePrice",
            type: "number",
            label: t('createProduct.price.purchasePrice.label'),
            placeholder: t('createProduct.price.purchasePrice.placeholder'),
            description:  t('createProduct.price.purchasePrice.description'),
            style: ""
        },
        {
            fieldName: "Profit",
            type: "number",
            label: t('createProduct.price.profit.label'),
            placeholder: t('createProduct.price.profit.placeholder'),
            description:  t('createProduct.price.profit.description'),
            style: `${form.watch("price") - form.watch("purchasePrice") > 0
                ? 'border-green-500'
                : form.watch("price") - form.watch("purchasePrice") < 0
                    ? 'border-red-500'
                    : ''}`
        },
    ]
    return (
        <>
            <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                {
                    values.map((input) => {
                        const { fieldName, label, placeholder, type, description, style } = input
                        return (

                            <FormField
                                key={fieldName}
                                control={form.control}
                                name={fieldName}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="capitalize">{label}</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder={placeholder}
                                                {...field}
                                                type={type}
                                                value={fieldName == "Profit" ? form.watch("price") - form.watch("purchasePrice") : null}
                                                disabled={fieldName == "Profit"}
                                                className={style}
                                            />
                                        </FormControl>
                                        {/* You can add additional elements like FormDescription and FormMessage here */}

                                        <FormDescription>{description}</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )
                    })
                }

            </div>
        </>
    )
}

export default FormPrice