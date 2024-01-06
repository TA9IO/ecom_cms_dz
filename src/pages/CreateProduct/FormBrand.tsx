import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, ArrowRight, Check, ChevronsUpDown, X } from "lucide-react";

import { useGetBrandsQuery } from "@/app/features/brands/brandsApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "@/components/ui/use-toast";
function FormBrand({ form, }) {
    const { t } = useTranslation()
    const [page, setPage] = useState(1)
    const [open, setOpen] = useState(false)
    const store = useAppSelector(state => state.store.selectedStore.id)
    const { isLoading, isFetching, data: brands } = useGetBrandsQuery(`${store}?page=${page}`)
    // console.log(brands.data.find((value) => value.id == form.watch("brand")).name)
    return (

        <>
            {isLoading ? <div className=" animate-pulse mt-4 flex justify-between items-center">
                <div>
                    <div className="h-4 bg-gray-300 rounded-full dark:bg-gray-600 w-48 mb-2.5"></div>
                    <div className="w-64 h-2.5 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                </div>
                <div className="h-4 bg-gray-300 rounded-full dark:bg-gray-700 w-12"></div>
            </div> : (
                <>
                    <FormField
                        control={form.control}
                        name="brand"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>product brand</FormLabel>
                                <Popover open={open} onOpenChange={setOpen}>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                variant="outline"
                                                role="combobox"
                                                className={cn(
                                                    "w-full justify-between",
                                                    !field.value && "text-muted-foreground"
                                                )}
                                            >
                                                {field.value
                                                    ? brands.data.find(
                                                        (brand) => brand.id == field.value
                                                    )?.name
                                                    : "Select brand"}
                                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[300px] p-0">
                                        <Command>
                                            <CommandInput placeholder="Search brand..." />
                                            <CommandEmpty>No brand found.</CommandEmpty>
                                            <CommandGroup>
                                                {brands.data.map((brand) => (
                                                    <CommandItem
                                                        value={JSON.stringify(brand.id)}
                                                        key={brand.value}
                                                        onSelect={() => {
                                                            form.setValue("brand", brand.id)
                                                            setOpen(false)
                                                        }}
                                                    >
                                                        <Check
                                                            className={cn(
                                                                "mr-2 h-4 w-4",
                                                                brand.id == field.value
                                                                    ? "opacity-100"
                                                                    : "opacity-0"
                                                            )}
                                                        />
                                                        {brand.name}
                                                    </CommandItem>
                                                ))}
                                                <CommandItem className="flex justify-between items-center gap-1 rtl:flex-row-reverse ">
                                                    <Button type="button" className="p-0 " variant="link" >
                                                        <ArrowLeft onClick={() => {
                                                            if (page > 1) {
                                                                setPage(prev => prev - 1)
                                                            }
                                                        }} className="cursor-pointer" />
                                                    </Button>
                                                    {page}
                                                    -
                                                    {brands.pageCount}
                                                    <ArrowRight onClick={() => {
                                                        if (brands.pageCount !== page) {
                                                            setPage(prev => prev + 1)
                                                        }
                                                    }} className="cursor-pointer" />
                                                </CommandItem>
                                            </CommandGroup>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                <FormDescription>
                                    This is the brand that will be used in the dashboard.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </>
            )}
        </>
    )
}

export default FormBrand