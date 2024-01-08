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
import { Link, NavLink, useNavigate } from 'react-router-dom';
import * as z from "zod";

import { useLoginMutation } from "@/app/features/auth/authApiSlice";
import { setCredentials } from "@/app/features/auth/authSlice";
import { useDispatch } from "react-redux";

import { ModeToggle } from "@/components/mode-toggle";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";


function Login() {
    const { t } = useTranslation();

    const dispatch = useDispatch()
    const [login, { isLoading }] = useLoginMutation()
    const { toast } = useToast();
    const navigate = useNavigate()

    const formSchema = z.object({
        // username: z.string().min(2).max(50),
        email: z.string().email(), // Email validation
        password: z.string().min(8).max(50), // Password validation (min length)
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: 'admin16@admin.com',
            password: 'admin@admin.com',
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
            const userData = await login({ ...values }).unwrap()
            console.log(userData)
            dispatch(setCredentials(userData))
            navigate('/select-store', { replace: true, state: { justAuthenticated: true } });
        } catch (error) {
            console.log(error)

            toast({
                variant: "destructive",
                duration: 2000,
                title: `${t("login.failedLoginToast.title")} 🔒🚫`, // Translate the title
                description: t("login.failedLoginToast.description"), // Translate the description
                // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
            });

        }
    }
    
    return (
        <>
            <div className="fixed" >
                <NavLink to='/'>home</NavLink>
                <ModeToggle/>
                <LanguageToggle className={''} />

            </div>
            
            <div className={` -z-50 max-w-[1600px] w-full rounded-full h-[366px] bg-gradient-to-b from-transparent from-0% via-90% to-100% via-transparent dark:via-indigo-700 to-transparent absolute bg-opacity-30 left-1/2 -translate-x-1/2 top-[-300px] blur-[100px]`}>
            </div>
            <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link to="/" >
                    <img
                        className="mx-auto h-12 w-auto  "
                        src='https://www.freepnglogos.com/uploads/comcast-png-logo/red-xfinity-png-logo-9.png'
                        alt="Logo"
                        />
                        </Link>
                    <h2 className="mt-6 text-center text-3xl font-extrabold">
                        {t("login.loginHeader")}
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
                                        to="/auth/register"
                                        className="font-medium hover:"
                                    >

                                        {t("login.forgotPassword")}
                                    </Link>
                                </div>

                                <div>
                                    <Button
                                        disabled={isLoading}
                                        type="submit"
                                        className="w-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                    >
                                        {
                                            isLoading ? (
                                                <>
                                                    <Loader2 className="me-2 h-4 w-4 animate-spin" />
                                                    {t("login.loginLoading")}
                                                </>
                                            )
                                                : t("login.login")

                                        }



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