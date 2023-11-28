import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ImageIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

function FormImage({ form }) {
const {t} = useTranslation()

    return (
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
                                    {t('createProduct.formImage.logoPlaceholder').toUpperCase()} <ImageIcon />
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
    )
}

export default FormImage