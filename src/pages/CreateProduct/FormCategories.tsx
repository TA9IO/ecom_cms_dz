import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { FormControl, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, ArrowRight, ChevronsUpDown, X } from "lucide-react";

import { useGetCategoriesQuery } from "@/app/features/categories/categoriesApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useTranslation } from "react-i18next";
function FormCategories({ form, }) {
    const { t } = useTranslation()
    const [page, setPage] = useState(1)
    const store = useAppSelector(state => state.store.selectedStore.id)
    const { isLoading, data: categoreis } = useGetCategoriesQuery(`${store}?page=${page}`)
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
                        name="categories"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                variant="outline"
                                                role="combobox"
                                                type="button"
                                                className={cn(
                                                    "justify-between",
                                                )}
                                            >
                                                {t("createProduct.categoties.trigger")}
                                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[200px] p-0">
                                        <Command>
                                            <CommandInput className="capitalize" placeholder={t("createProduct.categoties.search")} />
                                            <CommandEmpty>{t("createProduct.categoties.notFound")}</CommandEmpty>
                                            <CommandGroup>
                                                {categoreis.data.map((category) => (
                                                    <CommandItem
                                                        value={category.id}
                                                        key={category.id}
                                                        onSelect={() => {
                                                            const currentCategories = form.getValues('categories');
                                                            const newCategory = { id: category.id, name: category.name };

                                                            if (!currentCategories.some((c) => c.id === newCategory.id)) {
                                                                // If the category ID is not already in the array, add it
                                                                form.setValue('categories', [...currentCategories, newCategory]);
                                                            }
                                                        }}
                                                    >
                                                        {category.name}
                                                    </CommandItem>
                                                ))}
                                                <CommandItem className="flex justify-between items-center gap-1">
                                                    <Button type="button" className="p-0 " variant="link" >
                                                        <ArrowLeft onClick={() => {
                                                            if (page > 1) {
                                                                setPage(prev => prev - 1)
                                                            }
                                                        }} className="cursor-pointer" />
                                                    </Button>
                                                    {page}
                                                    -
                                                    {categoreis.pageCount}
                                                    <ArrowRight onClick={() => {
                                                        if (categoreis.pageCount !== page) {
                                                            setPage(prev => prev + 1)
                                                        }
                                                    }} className="cursor-pointer" />
                                                </CommandItem>
                                            </CommandGroup>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                <div className="flex gap-4 flex-wrap ">
                                    {field.value.map((val) => {
                                        const { id, name } = val
                                        return (
                                            <Button
                                                key={id}
                                                className='relative mt-4 border border-black '
                                                variant="secondary"
                                                type="button"
                                            >{name}
                                                <X
                                                    onClick={() => {
                                                        form.setValue('categories', field.value.filter(
                                                            (category) => category.id !== id

                                                        ));
                                                        field.value.filter(
                                                            (category) => category.id !== id

                                                        )
                                                    }}
                                                    className="absolute -top-2 -right-2 bg-white rounded-full text-black border border-black" size={16} />
                                            </Button>
                                        )
                                    })}
                                </div>
                                <FormDescription>
                                    {t("createProduct.categoties.description")}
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

export default FormCategories