import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
function FromStorageDetails({ form, values }) {
    return (
        <>
            <h2 className="text-lg font-medium mt-6">Storage details</h2>
            {
                values.map((input) => {
                    const { fieldName, label, plcaholder, type } = input
                    return (
                        <FormField
                            key={fieldName}
                            control={form.control}
                            name={fieldName}
                            render={({ field }) => (
                                <FormItem className="mt-4" >
                                    <FormLabel className="capitalize">{label}</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder={plcaholder}
                                            {...field}
                                            type={type}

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
        </>
    )
}

export default FromStorageDetails