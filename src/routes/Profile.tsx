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
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

function Profile({ showProfileDialoge, setShowProfileDialoge }) {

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
      label: t("login.formField.username.label"),
      plcaholder: t("login.formField.username.placeHolder"),
    },
    {
      fieldName: "email",
      type: "email",
      label: t("login.formField.email.label"),
      plcaholder: t("login.formField.email.placeHolder"),
    },

  ]


  async function onSubmit(values: z.infer<typeof formSchema>) {

    if (user.email === values.email && user.username === values.username) {
      toast({
        title: "nothig has chaged nigga -_-"
      })
      setShowProfileDialoge(false)
      return
    }


    console.log(values)

  }

  return (
    <Dialog open={showProfileDialoge} onOpenChange={setShowProfileDialoge}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-4 py-4" >
              {
                initialValues.map((item) => {
                  const { fieldName, label, plcaholder, type } = item

                  return (

                    <FormField
                      key={fieldName}
                      control={form.control}
                      name={fieldName}
                      render={({ field }) => (
                        <FormItem className="grid grid-cols-4 items-center gap-4" >
                          <FormLabel className="capitalize text-right">{label}</FormLabel>
                          <FormControl>
                            <Input placeholder={plcaholder} {...field} type={type} className="col-span-3" />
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
            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </Form>


      </DialogContent>
    </Dialog>
  )
}

export default Profile