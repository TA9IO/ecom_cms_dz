import { useCreateProductMutation } from "@/app/features/products/productsApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import SectionHeader from "@/components/ui/section-header";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/components/ui/use-toast";
import FormBrand from "@/pages/CreateProduct/FormBrand";
import FormCategories from "@/pages/CreateProduct/FormCategories";
import FormImage from "@/pages/CreateProduct/FormImage";
import FormPrice from "@/pages/CreateProduct/FormPrice";
import FormStock from "@/pages/CreateProduct/FormStock";
import FromStorageDetails from "@/pages/CreateProduct/FromStorageDetails";
import ProductInfo from "@/pages/CreateProduct/ProductInfo";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { z } from "zod";


function CreateProduct() {
    const { t } = useTranslation()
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
        brand: z.union([z.coerce.number().positive().nullish(), z.literal('')]),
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
            brand: null,
        },
    });
    
    const navigate = useNavigate()

    const store = useAppSelector(state => state.store.selectedStore.id)
    const [createProduct, { isLoading }] = useCreateProductMutation()
    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        console.log(values)


        try {
            const productData = await createProduct({
                ...values,
                store,
                imageUrl: "https://i.ebayimg.com/images/g/4j8AAOSwntZjmJiz/s-l1600.jpg"
            }).unwrap()
            toast({
                variant: "default",
                duration: 2000,
                title: `success created 👌`, // Translate the title
                description: "the product has succufully cretaed bruuh!", // Translate the description
                // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
            });

            navigate("/")

            console.log(productData)
        } catch (error) {
            console.log(error)

            toast({
                variant: "destructive",
                duration: 2000,
                title: `something went wrong 🚫`, // Translate the title
                description: "try again later nigga", // Translate the description
                // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
            });

        }
    }

    return (

        <div className="">
            <h1 className="flex justify-center text-4xl uppercase">{t('createProduct.pageTitle')} 🛒</h1>
            <div className="max-w-2xl mx-auto pt-16 pb-12 lg:max-w-7xl ">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="lg:grid lg:grid-cols-5 lg:gap-x-12 xl:gap-x-16">
                        <div className="lg:col-span-3" >
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.images')}</SectionHeader>

                            <FormImage form={form} />
                            <Separator className="my-8" />
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.productInformation')}</SectionHeader>


                            <ProductInfo form={form} />
                            <Separator className="my-8" />
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.price')}</SectionHeader>

                            <FormPrice form={form} />
                            <Separator className="my-8" />
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.categories')}</SectionHeader>

                            <FormCategories form={form} />

                        </div>

                        {/* Order summary */}
                        <div className="mt-10 lg:mt-0 lg:col-span-2">
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.stock')}</SectionHeader>
                            <FormStock form={form} />
                            <Separator className="my-12" />
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.storage')}</SectionHeader>
                            <FromStorageDetails form={form} />
                            <Separator className="my-8" />
                            
                            <SectionHeader classes="text-2xl mb-4">{t('createProduct.formSections.categories')}</SectionHeader>

                            <FormBrand form={form} />
                        </div>

                        <Button
                            disabled={isLoading}
                            type="submit"
                            className="lg:col-span-full mt-8 600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium hover:700 focus:ring-offset-gray-50 w-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                            {
                                isLoading
                                    ?
                                    <><Loader2 className="me-2 h-4 w-4 animate-spin" />{t('createProduct.submitButton')}👌</>
                                    :
                                    <>
                                        {t('createProduct.submitButton')} 👌
                                    </>
                            }
                        </Button>
                    </form>
                </Form>


            </div>
        </div>


    )
}

export default CreateProduct