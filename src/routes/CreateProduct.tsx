import { useCreateProductMutation } from "@/app/features/products/productsApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import FormCategories from "@/pages/CreateProduct/FormCategories";
import FormImage from "@/pages/CreateProduct/FormImage";
import FormPrice from "@/pages/CreateProduct/FormPrice";
import FormStock from "@/pages/CreateProduct/FormStock";
import FromStorageDetails from "@/pages/CreateProduct/FromStorageDetails";
import ProductInfo from "@/pages/CreateProduct/ProductInfo";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";


function CreateProduct() {

    const formSchema = z.object({
        name: z.string().min(5).max(100), // Adjust the min and max based on your requirements
        description: z.string().min(5),
        //price
        price: z.coerce.number().positive(),
        purchasePrice: z.union([z.coerce.number().positive().nullish(), z.literal('')]),
        compareAtPrice: z.union([z.coerce.number().positive().nullish(), z.literal('')]),
        Profit: z.coerce.number().optional(),

        //Stock Details
        stock: z.union([z.coerce.number().positive().nullish(), z.literal('')]),
        infiniteStorage: z.boolean().optional(),


        // Storage details
        SKU: z.union([z.string().min(5).nullish(), z.literal("")]),
        barcode: z.union([z.string().min(5).nullish(), z.literal("")]),
        weight: z.union([z.coerce.number().positive(), z.literal('')]),

        imageUrl: z.instanceof(File, { message: "please provide a logo" }).
            refine((f) => f.name, { message: "please provide a logo" })  // Store Logo validation
            .refine((f) => f.size <= 5000000, { message: "logo must be less than 5MO" })  // Store Logo validation
            .refine((f) => f.type.startsWith('image/'), { message: "logo must be an image" }),  // Store Logo validation

        isActive: z.boolean().default(true).optional(),
        categories: z.array(z.object({ id: z.string().uuid(), name: z.string() })), // Assuming Category is represented by UUID
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),

        defaultValues: {
            name: '', // Set the default value for name
            description: '',
            //price
            price: null, // Set the default value for price
            purchasePrice: null, // Set the default value for purchasePrice
            compareAtPrice: null, // Set the default value for purchasePrice
            Profit: null, // Set the default value for purchasePrice

            // Storage details
            SKU: "SKU123456789",
            barcode: "8712345678901",
            weight: 20,

            //Stock Details
            stock: null, // Set the default value for stock
            infiniteStorage: true,

            imageUrl: new File([], ""),
            isActive: true, // Set the default value for isActive
            categories: [], // Set the default value for categories
        },
    });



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
            //@ts-expect-error: ts(2363)
            style: `${form.watch("price") - form.watch("purchasePrice") > 0
                ? 'border-green-500'
                //@ts-expect-error: ts(2363)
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

    ]
    const store = useAppSelector(state => state.store.selectedStore.id)
    const [createProduct, { isLoading }] = useCreateProductMutation()
    const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values)
        const productData = await createProduct({
            ...values,
            store,
            imageUrl: "https://i.ebayimg.com/images/g/4j8AAOSwntZjmJiz/s-l1600.jpg"
        }).unwrap()
        console.log(productData)
    }

    return (

        <div className="">
            <h1 className="flex justify-center text-4xl uppercase"> Create Product </h1>
            <div className="max-w-2xl mx-auto pt-16 pb-12 lg:max-w-7xl ">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="lg:grid lg:grid-cols-5 lg:gap-x-12 xl:gap-x-16">
                        <div className="lg:col-span-3" >
                            <FormImage form={form} />
                            <ProductInfo form={form} />
                            <Separator className="my-5" />
                            <FormPrice form={form} values={priceValues} />
                            <Separator className="mt-6 mb-4" />
                            <h2 className="text-lg font-medium mb-2 ">Categoties</h2>
                            <FormCategories form={form} />
                        </div>
                        {/* Order summary */}
                        <div className="mt-10 lg:mt-0 lg:col-span-2">
                            <FormStock form={form} />
                            <Separator className="my-8" />
                            <FromStorageDetails form={form} values={StorageDetailsValues} />
                        </div>

                        <Button
                            disabled={isLoading}
                            type="submit"
                            className="lg:col-span-full mt-8 600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium hover:700 focus:ring-offset-gray-50 w-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                            {
                                isLoading ? (
                                    <>
                                        <Loader2 className="me-2 h-4 w-4 animate-spin" />
                                        Create Product 👌
                                    </>
                                )
                                    : "Create Product 👌"

                            }



                        </Button>
                    </form>
                </Form>


            </div>
        </div>


    )
}

export default CreateProduct