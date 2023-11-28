import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Infinity } from "lucide-react";
import { useTranslation } from "react-i18next";
function FormStock({ form }) {
    const { t } = useTranslation()

    return (
        <>
            <FormField
                control={form.control}
                name="infiniteStorage"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <FormLabel className="text-base flex gap-2">{t('createProduct.stockDetails.checkboxLabel')} <Infinity /> </FormLabel>
                            <FormDescription>
                                {t('createProduct.stockDetails.checkboxDescription1')}
                            </FormDescription>

                        </div>

                        <FormControl>
                            <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                aria-readonly
                            />
                        </FormControl>
                    </FormItem>
                )}
            />
            <FormDescription className="mt-2">
                {t('createProduct.stockDetails.checkboxDescription2')}
            </FormDescription>

            <FormField
                control={form.control}
                name={"stock"}

                render={({ field }) => (
                    <FormItem className="mt-4" >
                        <FormLabel className="capitalize">{t('createProduct.stockDetails.inputLabel')}</FormLabel>
                        <FormControl>
                            <Input
                                placeholder={t('createProduct.stockDetails.inputPlaceholder')}
                                {...field}
                                type="number"
                                disabled={form.watch('infiniteStorage')}
                                value={form.watch('infiniteStorage') ? "" : field.value}

                            />
                        </FormControl>
                        {/* You can add additional elements like FormDescription and FormMessage here */}
                        <FormDescription>{t('createProduct.stockDetails.inputDescription')}</FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </>
    )
}

export default FormStock