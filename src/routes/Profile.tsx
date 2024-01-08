import { selectCurrentUser } from "@/app/features/auth/authSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

function Profile({ showProfileDialoge, setShowProfileDialoge, editUser, isLoading }) {

  const { t } = useTranslation();


  const user = useAppSelector(state => selectCurrentUser(state))
  const formSchema = z.object({
    username: z.string().min(3).max(20), // Username validation
    email: z.string().email(), // Email validation

  });


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...user
    },
  });

  const initialValues = [
    {
      fieldName: "username",
      type: "text",
      label: t("userNav.editProfile.username.label"),
      plcaholder: t("userNav.editProfile.username.placeHolder"),
    },
    {
      fieldName: "email",
      type: "email",
      label: t("userNav.editProfile.email.label"),
      plcaholder: t("userNav.editProfile.email.placeHolder"),
    },

  ]


  async function onSubmit(values: z.infer<typeof formSchema>) {

    if (user.email === values.email && user.username === values.username) {
      toast({
        variant: 'destructive',
        title: t("userNav.editProfile.editError.title"),
        description: t("userNav.editProfile.editError.description"),
      })
      setShowProfileDialoge(false)
      return
    }
    try {
      //@
      const editedUser = await editUser({ id: user.id, ...values }).unwrap()
      const userData = JSON.parse(localStorage.getItem('user'));

      // Step 2: Modify the required fields (assuming you have new username and email values)
      console.log(editedUser)
      console.log(userData)

      // Step 3: Update local storage with the modified data
      localStorage.setItem('user', JSON.stringify(editedUser));

      // setShowProfileDialoge(false)



      toast({
        variant: "default",
        duration: 2000,
        title: `${t("brands.row.actions.edit.editBrandSuccess")} ✅`, // Translate the title
        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });
    } catch (error) {

      toast({
        variant: "destructive",
        duration: 2000,
        title: `${t("brands.row.actions.edit.editBrandError")} ⚠️`, // Translate the title

        // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
      });

    }

  }

  return (
    <Dialog open={showProfileDialoge} onOpenChange={setShowProfileDialoge}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {t("userNav.editProfile.title")}
          </DialogTitle>
          <DialogDescription>
            {t("userNav.editProfile.description")}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4" >
          <Form {...form}>
            <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
              {
                initialValues.map((item ,i) => {
                  const { fieldName, label, plcaholder, type } = item

                  return (
                    <>
                    <FormField
                      key={fieldName}
                      control={form.control}
                      name={fieldName}
                      render={({ field }) => (
                        <FormItem className="mb-6" >
                          <FormLabel className="capitalize">{label}</FormLabel>
                          <FormControl>
                            <Input placeholder={plcaholder} {...field} type={type} className="col-span-3" />
                          </FormControl>
                          {/* You can add additional elements like FormDescription and FormMessage here */}

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                      </>
                  )
                })
              }
              <DialogFooter>

                <Button
                  type="submit"
                  disabled={isLoading}
                >
                  {
                    isLoading ? (
                      <>
                        <Loader2 className="me-2 h-4 w-4 animate-spin" />
                        {t("userNav.editProfile.createButton")}
                      </>
                    )
                      : t("brands.row.actions.edit.save")
                  }
                </Button>
              </DialogFooter>
            </form>
          </Form>

        </div>

      </DialogContent>
    </Dialog>
  )
}

export default Profile