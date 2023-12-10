import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useTranslation } from "react-i18next";
function OrderNote({ form }) {

    const { t } = useTranslation()
    return (
        <FormField
            control={form.control}
            name="note"
            render={({ field }) => (
                <FormItem className="mt-8" >
                    <FormLabel>

                    {t('createOrder.orderNote.label')}

                    </FormLabel>
                    <FormControl>
                        <Textarea
                            className="block w-full border-gray-300 rounded-md shadow-sm  sm:text-sm"
                            placeholder={t('createOrder.orderNote.placeholder')}
                            {...field}
                        />
                    </FormControl>
                    <FormMessage />
                    <FormDescription>{t('createOrder.orderNote.description')}</FormDescription>
                </FormItem>
            )}
        />
    )
}

export default OrderNote