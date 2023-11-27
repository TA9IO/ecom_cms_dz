import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
function ProductInfo({ form }) {
    return (
        <>
            <FormField

                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem >
                        <FormLabel>

                            Product name
                        </FormLabel>
                        <FormControl>
                            <Input
                                className="block w-full border-gray-300 rounded-md shadow-sm  sm:text-sm"
                                placeholder={"product title"}
                                {...field}
                            />
                        </FormControl>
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

                            Product Description

                        </FormLabel>
                        <FormControl>
                            <Textarea
                                className="block w-full border-gray-300 rounded-md shadow-sm  sm:text-sm"
                                placeholder={"product Description"}
                                {...field}
                            />


                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </>
    )
}

export default ProductInfo