import { useRegisterMutation } from "@/app/features/auth/authApiSlice";
// import { useAppDispatch } from "@/app/store";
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
import { ToastAction } from "@/components/ui/toast";
import { toast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation, } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import * as z from "zod";


function Register() {
  const { t } = useTranslation();

  const formSchema = z.object({
    username: z.string().min(5).max(50), // Username validation
    email: z.string().email(), // Email validation
    password: z.string().min(8).max(50), // Password validation (min length)
    confirmPassword: z.string().min(8).max(50), // Password validation (min length)
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: 'james',
      email: 'admin@admin.com',
      password: 'admin@admin.com',
      confirmPassword: 'admin@admin.com'
    },
  });

  const initialValues: {
    fieldName: "username" | "email" | "password" | "confirmPassword";
    type: string;
    label: string;
    plcaholder: string;
  }[] = [
      {
        fieldName: "username",
        type: "text",
        label: t("login.formField.username.label"),
        plcaholder: t("login.formField.username.placeHolder"),
      },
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
      },
      {
        fieldName: "confirmPassword",
        type: "password",
        label: t("login.formField.confirmPassword.label"),
        plcaholder: t("login.formField.confirmPassword.placeHolder"),
      }
    ]

  // Define a submit handler.
  const [register, { isLoading }] = useRegisterMutation()

  const navigate = useNavigate()

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const userData = await register({ ...values }).unwrap()
      console.log(userData)
      navigate('/auth/login', { replace: true, state: { justCreated: true } });
    } catch (error) {
      console.log(error.data.message[0])
      if (error.data.message[0] === "emailAlreadyExists") {
        toast({
          variant: "destructive",
          duration: 2000,
          title: `${t("login.existingEmailToast.title")}`, // Translate the title
          description: t("login.existingEmailToast.description"), // Translate the description
          action: <ToastAction altText="Try again">{t("login.existingEmailToast.actionText")}</ToastAction>

          , // Translate the action text
        });
        form.setError("email", {
          type: "manual",
          message: t("login.existingEmailToast.description"), // Use the same message as the toast
        });
      } else {
        toast({
          variant: "destructive",
          duration: 2000,
          title: `${t("login.registrationError.title")}`, // Translate the title
          description: t("login.registrationError.description"), // Translate the description
          action: <ToastAction altText="Try again">{t("login.registrationError.actionText")}</ToastAction>, // Translate the action text
        });
      }

    }
  }
  return (
    <>
    <div className={` -z-50 max-w-[1600px] w-full rounded-full h-[366px] bg-gradient-to-b from-transparent from-0% via-90% to-100% via-transparent dark:via-indigo-700 to-transparent absolute bg-opacity-30 left-1/2 -translate-x-1/2 top-[-300px] blur-[100px]`}>
            </div>
      <div className="fixed" >
        <LanguageToggle className={''} />

      </div>
      <div className="min-h-full flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Link to="/" >

            <img
              className="mx-auto h-12 w-auto"
              src='https://www.freepnglogos.com/uploads/comcast-png-logo/red-xfinity-png-logo-9.png'
              alt="Logo"
            />
          </Link>
          <h2 className="mt-6 text-center text-3xl font-extrabold">
            {t("login.registerHeader")}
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


                <div className="text-sm opacity-90">
                  <Link
                    to="/auth/login"
                    className="font-medium hover:"
                  >

                    {t("login.already")}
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
                          {t("login.registerLoading")}
                        </>
                      )
                        : t("login.register")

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

export default Register