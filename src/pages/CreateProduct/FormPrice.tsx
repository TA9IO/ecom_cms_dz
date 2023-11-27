import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
function FormPrice({ form, values }) {
    return (
        <>

            <h1>Price</h1>
            <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                {
                    values.map((input) => {
                        const { fieldName, label, plcaholder, type, style } = input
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
                                                placeholder={plcaholder}
                                                {...field}
                                                type={type}
                                                value={fieldName == "Profit" ? form.watch("price") - form.watch("purchasePrice") : null}
                                                disabled={fieldName == "Profit"}
                                                className={style}
                                            />
                                        </FormControl>
                                        {/* You can add additional elements like FormDescription and FormMessage here */}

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