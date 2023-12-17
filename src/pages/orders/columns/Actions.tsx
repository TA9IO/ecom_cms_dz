import { useDeleteOrderMutation } from "@/app/features/orders/ordersApiSlice"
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

    const [deleteOrder, { isLoading }] = useDeleteOrderMutation(id)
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
                    <DropdownMenuLabel>
                        {t("orders.row.actions.label")}
                    </DropdownMenuLabel>

                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => {
                        console.log('editd')
                        toast({
                            title: "edit soon"
                        })
                    }} >
                        {t("orders.row.actions.edit")}
                    </DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => setShowDeleteDialog(true)} className="text-red-700 dark:text-red-600 font-bold " >
                        {t("orders.row.actions.delete.button")}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>



            <AlertDialog open={Number(showDeleteDialog) + Number(isLoading) == 2 || isLoading || showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t("orders.row.actions.delete.title")}</AlertDialogTitle>
                        <AlertDialogDescription className="leading-6">
                            {t("orders.row.actions.delete.content")}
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
                                        const deleted = await deleteOrder(id).unwrap()

                                        console.log(deleted)
                                        setShowDeleteDialog(false)
                                        toast({
                                            variant: "default",
                                            duration: 3000,
                                            title: `${t("orders.row.actions.delete.deleteOrderSuccess", { id: deleted.id })} ✅`, // Translate the title
                                            // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
                                        });
                                    } catch (error) {
                                        console.log(error)
                                        setShowDeleteDialog(false)


                                        toast({
                                            variant: "destructive",
                                            duration: 6000,
                                            // title: `${t("categories.row.actions.delete.deleteCategoryError")} 🚫`, // Translate the title
                                            title: `${t("orders.row.actions.delete.deleteOrderError", { error: JSON.stringify(error) })} ⚠️` // Translate the title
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