import LanguageToggle from "@/components/language-toggle";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation, } from 'react-i18next';
import { Link } from 'react-router-dom';
import * as z from "zod";


import { useDispatch } from "react-redux";
import { setCredentials } from "@/app/features/auth/authSlice";
import { useLoginMutation } from "@/app/features/auth/authApiSlice";

function Login() {
    const { t } = useTranslation();

    const dispatch = useDispatch()
    const [login, { isLoading }] = useLoginMutation()

    const formSchema = z.object({
        // username: z.string().min(2).max(50),
        email: z.string().email(), // Email validation
        password: z.string().min(8).max(50), // Password validation (min length)
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const initialValues: {
        fieldName: "email" | "password";
        type: string;
        label: string;
        plcaholder: string;
    }[] = [
            {
                fieldName: "email",
                type: "email",
                label: t("login.formField.email.label"),
                plcaholder: t("login.formField.email.placeHolder"),
            },
            {
                fieldName: "password",
                type: "password",
                label: t("login.formField.password.label"),
                plcaholder: t("login.formField.password.placeHolder"),
            }
        ]

    // Define a submit handler.
    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            const userData = await login({...values}).unwrap()
            console.log(userData)
            dispatch(setCredentials({...userData}))
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="fixed" >
                <LanguageToggle className={''} />

            </div>
            <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <img
                        className="mx-auto h-12 w-auto"
                        src="https://pngimg.com/d/pinterest_PNG26.png"
                        alt="Logo"
                    />
                    <h2 className="mt-6 text-center text-3xl font-extrabold">
                        {t("login.title")}
                    </h2>

                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="py-8 px-4 shadow sm:rounded-lg sm:px-10">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                {initialValues.map((ele) => {
                                    const { fieldName, label, plcaholder, type } = ele
                                    return (

                                        <FormField
                                            key={fieldName}
                                            control={form.control}
                                            name={fieldName}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="capitalize">{label}</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder={plcaholder} {...field} type={type} />
                                                    </FormControl>
                                                    {/* You can add additional elements like FormDescription and FormMessage here */}

                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    )
                                })}


                                <div className="text-sm opacity-90 dirr">
                                    <Link
                                        to="/auth/forgetpassword"
                                        className="font-medium hover:"
                                    >

                                        {t("login.forgotPassword")}
                                    </Link>
                                </div>

                                <div>
                                    <Button
                                        type="submit"
                                        className="w-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                    >
                                        {t("login.login")}

                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </>

    )
}

export default Login