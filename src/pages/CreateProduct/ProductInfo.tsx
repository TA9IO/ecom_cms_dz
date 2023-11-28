import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "react-i18next";
function ProductInfo({ form }) {

    const { t } = useTranslation()

    return (
        <>
            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem >
                        <FormLabel>

                            {t('createProduct.productInfo.productNameLabel')}
                        </FormLabel>
                        <FormControl>
                            <Input
                                className="block w-full border-gray-300 rounded-md shadow-sm  sm:text-sm"
                                placeholder={t('createProduct.productInfo.productNamePlaceholder')}
                                {...field}
                            />
                        </FormControl>
                        <FormDescription>{t('createProduct.productInfo.productNameDescription')}</FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem className="mt-8" >
                        <FormLabel>

                            {t('createProduct.productInfo.productDescriptionLabel')}

                        </FormLabel>
                        <FormControl>
                            <Textarea
                                className="block w-full border-gray-300 rounded-md shadow-sm  sm:text-sm"
                                placeholder={t('createProduct.productInfo.productDescriptionPlaceholder')}
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        <FormDescription>{t('createProduct.productInfo.productDescriptionDescription')}</FormDescription>
                    </FormItem>
                )}
            />
        </>
    )
}

export default ProductInfo