import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Infinity } from "lucide-react";
function FormStock({ form }) {
    return (
        <>
            <h2 className="text-lg font-medium mb-4">Stock details</h2>
            <FormField
                control={form.control}
                name="infiniteStorage"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <FormLabel className="text-base flex gap-2">infinite Storage <Infinity /> </FormLabel>
                            <FormDescription>
                                Your product will have infinite Storage.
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


            <FormField
                control={form.control}
                name={"stock"}

                render={({ field }) => (
                    <FormItem className="mt-4" >
                        <FormLabel className="capitalize">{"stock"}</FormLabel>
                        <FormControl>
                            <Input
                                placeholder="Stock"
                                {...field}
                                type="number"
                                disabled={form.watch('infiniteStorage')}
                                value={form.watch('infiniteStorage') ? "" : field.value}

                            />
                        </FormControl>
                        {/* You can add additional elements like FormDescription and FormMessage here */}

                        <FormMessage />
                    </FormItem>
                )}
            />
        </>
    )
}

export default FormStock