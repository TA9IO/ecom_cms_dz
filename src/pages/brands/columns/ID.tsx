import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { useTranslation } from "react-i18next"

export function BrandIDHeader() {

    return (
        "ID"
    )
}
export function BrandIDRow({ id }) {

const {t} = useTranslation()
    return (

        <Button
            variant="link"

            onClick={() => {
                navigator.clipboard.writeText(id)
                toast({
                    variant: "default",
                    duration: 3000,
                    title: t('brands.row.id.copyIDToast'), // Translate the title
                    // action: <ToastAction altText="ùTry again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                });
            }}
            className="capitalize m-0 p-0 ">#{id}</Button>

    )
}
