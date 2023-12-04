
import { Order, OrderStatus } from "@/app/features/orders/ordersApiSlice"
import { Button } from "@/components/ui/button"
import { ColumnDef } from "@tanstack/react-table"
import { DateHeader } from "../products/columns/Date"
import ActionsRow from "./columns/Asctions"
import { StatusCell } from "./columns/Status"


import {
    AlertCircle,
    Ban,
    CheckCheck,
    CheckCircle,
    Clock,
    LucideIcon,
    Package2,
    TruckIcon,
    Undo2Icon
} from "lucide-react"

export type Status = {
    status: OrderStatus
    label: string
    icon: LucideIcon
}

export const statuses: Status[] = [
    {
        status: OrderStatus.ORDER_PLACED,
        label: "ORDER PLACED",
        icon: CheckCircle,
    },
    {
        status: OrderStatus.CONFIRMED,
        label: "CONFIRMED",
        icon: CheckCheck,
    },

    //**********//
    {
        status: OrderStatus.CANCELED,
        label: "CANCELED",
        icon: Ban,
    },
    {
        status: OrderStatus.SHIPPED,
        label: "SHIPPED",
        icon: TruckIcon,
    },
    //**********//
    {
        status: OrderStatus.PENDING,
        label: "PENDING",
        icon: Clock,
    },
    {
        status: OrderStatus.RETURNED,
        label: "RETURNED",
        icon: Undo2Icon,
    },
    {
        status: OrderStatus.DELIVERED,
        label: "DELIVERED",
        icon: Package2,
    },
    //**********//
    {
        status: OrderStatus.SUSPECTED_SPAM,
        label: "SPAM",
        icon: AlertCircle,
    },

]
export const columns: ColumnDef<Order>[] = [
    {
        accessorKey: "id",
        header: "ID",
        cell: ({ row }) => (
            <div className="capitalize">#{row.getValue("id")}</div>
        ),
    },

    {
        accessorKey: "product",
        header: "product",
        cell: ({ row }) => (
            
            <Button className="capitalize">product.name</Button>
        ),
    },

    {
        accessorKey: "clientName",
        header: "Client Details",
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("clientName")}</div>
        ),
    },


    {
        accessorKey: "clientNumber",
        header: "Client name",
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("clientNumber")}</div>
        ),
    },
    {
        accessorKey: "status",
        header: "status",
        cell: ({ row }) => {


            
            const id = row.getValue("id")
            return (

                <StatusCell
                    original={statuses.find((value) => value.status === row.getValue("status"))}
                    statuses={statuses}
                    id={id}

                />
            )
        }
    },




    {
        accessorKey: "createdAt",
        header: () => (
            <DateHeader />
        ),
        cell: ({ row }) => {
            const dateString: string = row.getValue('createdAt')

            const currentDate = new Date();
            const inputDate = new Date(dateString);

            const timeDifference = currentDate.getTime() - inputDate.getTime(); // Convert to timestamps
            const seconds = Math.floor(timeDifference / 1000);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);
            const days = Math.floor(hours / 24);
            const weeks = Math.floor(days / 7);
            const months = Math.floor(weeks / 4);

            if (months > 0) {
                return months === 1 ? 'one month ago' : `${months} months ago`;
            } else if (weeks > 0) {
                return weeks === 1 ? 'one week ago' : `${weeks} weeks ago`;
            } else if (days > 0) {
                return days === 1 ? 'one day ago' : `${days} days ago`;
            } else if (hours > 0) {
                return hours === 1 ? 'one hour ago' : `${hours} hours ago`;
            } else if (minutes > 0) {
                return minutes === 1 ? 'one minute ago' : `${minutes} minutes ago`;
            } else {
                return 'just now';
            }
        }
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            const id = row.original.id
            return <ActionsRow id={id} />
        }

    },
]