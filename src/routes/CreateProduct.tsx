import { useGetCategoriesQuery } from "@/app/features/categories/categoriesApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, ChevronsUpDown, ImageIcon, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";


function CreateProduct() {
    const { t } = useTranslation();
    console.log(t)

    const formSchema = z.object({
        name: z.string().min(2).max(50).optional(), // Adjust the min and max based on your requirements
        description: z.string(),
        //price
        price: z.coerce.number().positive(),
        purchasePrice: z.coerce.number().positive(),
        compareAtPrice: z.coerce.number().positive(),
        Profit: z.coerce.number().positive(),
        // Storage details
        SKU: z.string().min(1),
        barcode: z.string().min(1),
        weight: z.coerce.number().positive(),

        stock: z.coerce.number().positive().optional(),
        imageUrl: z.instanceof(File, { message: "please provide a logo" }).
            refine((f) => f.name, { message: "please provide a logo" })  // Store Logo validation
            .refine((f) => f.size <= 5000000, { message: "logo must be less than 5MO" })  // Store Logo validation
            .refine((f) => f.type.startsWith('image/'), { message: "logo must be an image" }),  // Store Logo validation
        isActive: z.boolean().optional(),
        categories: z.array(z.object({ id: z.string().uuid(), name: z.string() })), // Assuming Category is represented by UUID
        store: z.string().uuid(), // Assuming Store is represented by UUID
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),

        defaultValues: {
            name: '', // Set the default value for name
            description: 'rerre',
            //price
            price: null, // Set the default value for price
            purchasePrice: null, // Set the default value for purchasePrice
            compareAtPrice: null, // Set the default value for purchasePrice
            Profit: null, // Set the default value for purchasePrice

            // Storage details
            SKU: "",
            barcode: "",
            weight: 0,
            stock: 0, // Set the default value for stock

            imageUrl: new File([], ""),
            isActive: false, // Set the default value for isActive
            categories: [], // Set the default value for categories
            store: '', // Set the default value for store
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {

        console.log(values)
    }

    const priceValues = [
        {
            fieldName: "price",
            type: "number",
            label: "sell price",
            plcaholder: "price",
            style: ""
        },
        {
            fieldName: "compareAtPrice",
            type: "number",
            label: "compare to Price",
            plcaholder: "compare to Price",
            style: "line-through"
        },
        {
            fieldName: "purchasePrice",
            type: "number",
            label: "purchase Price",
            plcaholder: "purchase Price",
            style: ""
        },
        {
            fieldName: "Profit",
            type: "number",
            label: "Profit",
            plcaholder: "Profit",
            style: `${form.watch("price") - form.watch("purchasePrice") > 0
                ? 'border-green-500'
                : form.watch("price") - form.watch("purchasePrice") < 0
                    ? 'border-red-500'
                    : ''}`
        },
    ]
    const StorageDetailsValues = [
        {
            fieldName: "SKU",
            type: "text",
            label: "SKU",
            plcaholder: "SKU",

        },
        {
            fieldName: "barcode",
            type: "text",
            label: "barcode",
            plcaholder: "barcode",

        },
        {
            fieldName: "weight",
            type: "number",
            label: "weight",
            plcaholder: "weight",

        },
        {
            fieldName: "stock",
            type: "number",
            label: "stock",
            plcaholder: "stock",

        },
    ]

    const store = useAppSelector(state => state.store.selectedStore.id)
    const { isLoading, data: categoreis } = useGetCategoriesQuery(`${store}?page=${1}`)


    return (

        <div className="">
            <div className="max-w-2xl mx-auto pt-16 pb-12 lg:max-w-7xl ">
                <h2 className="sr-only">Checkout</h2>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="lg:grid lg:grid-cols-5 lg:gap-x-12 xl:gap-x-16">
                        <div className="lg:col-span-3" >
                            <FormField
                                control={form.control}
                                name="imageUrl"
                                render={({ field }) => (
                                    <FormItem className="mb-4" >
                                        <FormLabel className='bg-background border w-full h-36 flex justify-center items-center gap-4 cursor-pointer rounded-lg border-dashed' >

                                            {
                                                form.getValues("imageUrl")?.name ? <img
                                                    width={"100px"}
                                                    src={URL.createObjectURL(form.getValues("imageUrl"))}
                                                    alt={`Image`}
                                                /> :
                                                    <>
                                                        {"product image".toUpperCase()} <ImageIcon />
                                                    </>
                                            }
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                accept="image/*"
                                                type="file"
                                                className='hidden'
                                                onChange={(e) =>
                                                    field.onChange(e.target.files ? e.target.files[0] : null)
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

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

                            <Separator className="my-5" />
                            <h1>Price</h1>
                            <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                                {
                                    priceValues.map((input) => {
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

                            <Separator className="mt-6 mb-4" />
                            <h2 className="text-lg font-medium mb-2 ">Categoties</h2>
                            {isLoading ? 'loading categories... : ' : (
                                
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
                                                            className={cn(
                                                                "justify-between",
                                                            )}
                                                        >
                                                            Select Product categories
                                                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-[200px] p-0">
                                                    <Command>
                                                        <CommandInput placeholder="Search language..." />
                                                        <CommandEmpty>No category found.</CommandEmpty>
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
                                                                <Button className="p-0"><ArrowLeft /></Button>
                                                                <Button className="p-0"><ArrowRight /></Button>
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
                                                This is the language that will be used in the dashboard.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                            )}

                        </div>


                        {/* Order summary */}
                        <div className="mt-10 lg:mt-0 lg:col-span-2">
                            <h2 className="text-lg font-medium ">Storage details</h2>

                            {
                                StorageDetailsValues.map((input) => {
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



                        </div>

                        <Button
                            type="submit"
                            className="lg:col-span-full w-full mt-8  600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium hover:700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                        >
                            Confirm order
                        </Button>
                    </form>
                </Form>


            </div>
        </div>


    )
}

export default CreateProduct