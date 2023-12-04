import { useDeleteProductMutation } from "@/app/features/products/productsApiSlice"
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/use-toast"
import { Loader2, MoreHorizontal } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"


function ActionsRow({ id }) {

    const { t } = useTranslation()
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)

    const [deleteProduct, { isLoading }] = useDeleteProductMutation(id)

    return (
        <>
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>{t("products.row.actions.label")}</DropdownMenuLabel>

                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => {
                        navigator.clipboard.writeText(id)
                        toast({
                            variant: "default",
                            duration: 3000,
                            title: t("products.row.actions.copyIDToast"), // Translate the title
                            // action: <ToastAction altText="ùTry again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                        });
                    }} >
                        {t("products.row.actions.copyID")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setShowDeleteDialog(true)} className="text-red-700 dark:text-red-600 font-bold " >
                        {t("products.row.actions.delete.button")}</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>



            <AlertDialog open={Number(showDeleteDialog) + Number(isLoading) == 2 || isLoading || showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t("products.row.actions.delete.title")}</AlertDialogTitle>
                        <AlertDialogDescription>
                            {t("products.row.actions.delete.content")}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="rtl:me-2" >Cancel</AlertDialogCancel>
                        <Button
                            variant="destructive"
                            disabled={isLoading}
                            className="me-2"
                            onClick={
                                async () => {

                                    try {
                                        const deleted = await deleteProduct(id).unwrap()

                                        console.log(deleted)
                                        setShowDeleteDialog(false)
                                        toast({
                                            variant: "default",
                                            duration: 3000,
                                            title: `${t("products.row.actions.delete.deleteProductSuccess", { id: deleted.name })} ✅`, // Translate the title
                                            // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                                        });
                                    } catch (error) {
                                        console.log(error)
                                        setShowDeleteDialog(false)


                                        toast({
                                            variant: "destructive",
                                            duration: 6000,
                                            // title: `${t("categories.row.actions.delete.deleteCategoryError")} 🚫`, // Translate the title
                                            title: `${t("products.row.actions.delete.deleteProductError", { error: JSON.stringify(error) })} ⚠️` // Translate the title
                                            // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                                        });

                                    }

                                }}
                        >
                            {isLoading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}

                            {t("categories.row.actions.delete.confirm")}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default ActionsRow