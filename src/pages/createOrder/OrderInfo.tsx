import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";


function OrderInfo({ form }) {
const {t} = useTranslation()
    return (
        <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">

            <FormField
                control={form.control}
                name="clientName"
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
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="clientNumber"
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
                                type="tel"
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>
    )
}

export default OrderInfo