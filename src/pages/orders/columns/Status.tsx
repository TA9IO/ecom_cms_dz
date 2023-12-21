
import * as React from "react"

import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

import { ChevronDown } from "lucide-react"
import { OrderStatus, useEditOrderMutation } from "@/app/features/orders/ordersApiSlice"
import { toast } from "@/components/ui/use-toast"
import { useTranslation } from "react-i18next"

export function StatusHeader() {
    const {t} = useTranslation()

    return t('orders.header.status')
}

export function StatusCell({ original, statuses, id }) {
    const [open, setOpen] = React.useState(false)
    // const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(original)
    const [editProduct, { isLoading }] = useEditOrderMutation()

    const handleStatusChange = async (id: number, status: OrderStatus) => {


        const data = { status }
        try {
            const editedStatus = await editProduct({ id, ...data }).unwrap()
            console.log(editedStatus)
            toast({
                variant: "default",
                duration: 2000,
                title: `Status Edited succusfully ✅`, // Translate the title
                // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
            });
        } catch (error) {

            toast({
                variant: "destructive",
                duration: 2000,
                title: `Tnaket Bro ⚠️`, // Translate the title

                // action: <ToastAction altText="Try again">{t("login.failedLoginToast.actionText")}</ToastAction>, // Translate the action text
            });

        }

    }
    const {t} = useTranslation()

    return (
        <>
            {isLoading ? (
                <div className="flex flex-row ms-8 gap-4">
                    <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.0s]"></div>
                    <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.1s]"></div>
                    <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.2s]"></div>
                </div>
            ) :
                (
                    <div className="flex items-center space-x-4">
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-[auto] flex justify-between items-center px-2 "
                                >
                                    {/* {selectedStatus ? (
                            <>
                                <selectedStatus.icon className="me-2 h-4 w-4 shrink-0" />
                                {selectedStatus.label}
                            </>
                        ) : ( */}
                                    <span className="flex justify-start items-center ">
                                        <original.icon
                                            className="me-2 h-4 w-4"
                                        />
                                        <span className="text-sm whitespace-nowrap" >{original.label}</span>
                                    </span>
                                    <ChevronDown className="ms-2" size={18} />

                                    {/* )} */}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="p-0" side="right" align="start">
                                <Command>
                                    <CommandInput placeholder={`${t('orders.row.status.search')}...`} />
                                    <CommandList>
                                        <CommandEmpty>No results found.</CommandEmpty>
                                        <CommandGroup>
                                            {statuses.map((status) => (
                                                <CommandItem
                                                    key={status.status}
                                                    // value={status}
                                                    onSelect={() => {
                                                        if (original.status == status.status) {
                                                            setOpen(false)
                                                            return;
                                                        }
                                                        handleStatusChange(id, status.status)
                                                        setOpen(false)
                                                    }}
                                                >
                                                    <status.icon
                                                        className={cn(
                                                            "me-2 h-4 w-4",
                                                            status.status === original?.status
                                                                ? "opacity-100"
                                                                : "opacity-40"
                                                        )}
                                                    />
                                                    <span

                                                    >{status.label}</span>
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>
                )
            }
        </>
    )
}
