import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { statuses } from "@/pages/orders/colums";
import { useTranslation } from "react-i18next";
function OrderStatusSelect({ form }) {
const {t} = useTranslation()
    return (
        <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>{t('createOrder.orderStatus.label')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a verified email to display" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {statuses.map((status) => {
                                return (
                                    <SelectItem key={status.status} value={status.status}>
                                        <div className="flex gap-2 items-center" >
                                            <status.icon size={18} />
                                            {status.label}
                                        </div>
                                    </SelectItem>

                                )
                            })}
                        </SelectContent>
                    </Select>
                    <FormDescription>
                    {t('createOrder.orderStatus.description')}
                    </FormDescription>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
}

export default OrderStatusSelect