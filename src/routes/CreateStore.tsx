import { apiSlice } from '@/app/api/apiSlice'
import { useCreateStoreMutation } from '@/app/features/stores/storeApiSlice'
import { useAppDispatch } from '@/app/hooks'
import LanguageToggle from '@/components/language-toggle'
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from '@/components/ui/use-toast'
import { zodResolver } from '@hookform/resolvers/zod'
import { ImageIcon, Loader2 } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
// import React from 'react'

function CreateStore() {

    const { t } = useTranslation()
    const [creaetStore, { isLoading }] = useCreateStoreMutation()
    const dispatch= useAppDispatch()
    const location = useLocation()
    const navigate = useNavigate()
    const formSchema = z.object({
        name: z.string().min(2).max(100), // Store Name validation
        description: z.string().min(10).max(500), // Store Description validation
        logo: z.instanceof(File, { message: "please provide a logo" }).
            refine((f) => f.name, { message: "please provide a logo" })  // Store Logo validation
            .refine((f) => f.size <= 5000000, { message: "logo must be less than 5MO" })  // Store Logo validation
            .refine((f) => f.type.startsWith('image/'), { message: "logo must be an image" })  // Store Logo validation
    })

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: `random store ${Math.floor(Math.random() * 1000)}`, // Default store name
            description: 'random store Description', // Default store description
            logo: new File([], ""), // Default store logo
        },
    })
    async function onSubmit(values: z.infer<typeof formSchema>) {

        const storeData = await creaetStore({ ...values, logo: JSON.stringify(values.logo) }).unwrap()
        dispatch(apiSlice.util.invalidateTags(['store']))
        navigate('/select-store')
        console.log(storeData)
    }
    //     console.log(event.target.files)
    //     if (event.target.files) {
    //         const names = Array.from(event.target.files).map((file) => file.name);
    //         setFileNames(names);
    //     }
    // };

    useEffect(() => {
        if (location.state && location.state.noStore) {

            toast({
                variant: "destructive",
                duration: 4000,
                title: "Welcome to Our E-commerce Platform!",
                description: "You are now logged in. To get started, please create your first store.",
            });
            window.history.replaceState({}, document.title)


        }

    }, [])
    return (
        <>
            <div className="fixed bottom-0">

                <ModeToggle />
                <LanguageToggle className='' />
            </div>
            <div className="bg-gray-200  dark:bg-gray-900 h-screen ">

                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    <div>
                        <div className="md:grid md:grid-cols-3 md:gap-6">
                            <div className="md:col-span-1">
                                <div className="px-4 sm:px-0">
                                    <h3 className="text-lg font-medium leading-6">
                                        {t("createStore.welcomeTitle")}
                                    </h3>
                                    <p className="mt-1 text-sm opacity-60">
                                        {t("createStore.welcomeDescription")}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-[#020817cb] rounded-xl  mt-5 md:mt-0 md:col-span-2">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)}>
                                        <div className="shadow sm:rounded-md sm:overflow-hidden">

                                            <div className="  px-4 py-5 space-y-6 sm:p-6">

                                                <FormField
                                                    control={form.control}
                                                    name="name"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>
                                                                {t("createStore.form.storeNameLabel")}

                                                            </FormLabel>
                                                            <FormControl>
                                                                <Input placeholder={t("createStore.form.storeNamePlaceholder")} {...field} />
                                                            </FormControl>
                                                            <FormDescription>
                                                                {t("createStore.form.storeNameDescription")}
                                                            </FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="description"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>{t("createStore.form.storeDescriptionPlaceholder")}</FormLabel>
                                                            <FormControl>
                                                                <Textarea placeholder={t("createStore.form.storeDescriptionPlaceholder")} {...field} />
                                                            </FormControl>
                                                            <FormDescription>
                                                                {t("createStore.form.storeDescriptionDescription")}
                                                            </FormDescription>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="logo"
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel className='bg-background border w-full h-36 flex justify-center items-center gap-4 cursor-pointer rounded-lg border-dashed' >

                                                                {
                                                                    form.getValues("logo")?.name ? <img
                                                                        width={"100px"}
                                                                        src={URL.createObjectURL(form.getValues("logo"))}
                                                                        alt={`Image`}
                                                                    /> :
                                                                        <>
                                                                            {t("createStore.form.storeLogoPlaceholder").toUpperCase()} <ImageIcon />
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
                                            </div>
                                            <div className="px-4 py-3 text-right sm:px-6">
                                                <Button
                                                    type="submit"
                                                    className='w-full'
                                                >
                                                    {
                                                        isLoading ? (
                                                            <>
                                                                <Loader2 className="me-2 h-4 w-4 animate-spin" />
                                                                {t("login.loginLoading")}
                                                            </>
                                                        )
                                                            : t("createStore.form.submitButtonLabel").toUpperCase()


                                                    }
                                                </Button>
                                            </div>
                                        </div>
                                    </form>
                                </Form>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>


    )
}

// const initialValues = [
//     {
//         fieldName: "storeName",
//         type: "text",
//         label: "Store Name Label", // Replace with your actual label
//         placeholder: "Store Name Placeholder", // Replace with your actual placeholder
//     },
//     {
//         fieldName: "storeDescription",
//         type: "text",
//         label: "Store Description Label", // Replace with your actual label
//         placeholder: "Store Description Placeholder", // Replace with your actual placeholder
//     },
//     {
//         fieldName: "storeLogo",
//         type: "file", // Use "file" type for image uploads
//         label: "Upload Store Logo", // Replace with your actual label for logo upload
//         placeholder: "Choose a store logo", // Replace with your actual placeholder
//     },
//     {
//         fieldName: "storeCoverPhoto",
//         type: "file", // Use "file" type for image uploads
//         label: "Upload Store Cover Photo", // Replace with your actual label for cover photo upload
//         placeholder: "Choose a store cover photo", // Replace with your actual placeholder
//     }
// ];






export default CreateStore