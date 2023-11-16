import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import { DeleteActionsCell, EditActionsCell } from "../categories/columuns/Actions";


// TODO: edit to the real product this is a copy from category
interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    stock: number;
    imageUrl: string;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    storeId: number;
}


export const columns: ColumnDef<Product>[] = [

    {
        accessorKey: "imageUrl",
        header: "image",
        cell: ({ row }) => (
            <div className="w-14 h-14">
                <img src={row.getValue("imageUrl")} className="capitalize border-[1px] h-14 w-14 rounded-sm"></img>

            </div>
        ),
    },
    {
        accessorKey: "name",
        header: "name",
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("name")}</div>
        ),
    },
    {
        accessorKey: "price",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Price
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => <div className="uppaercase">{row.getValue("price")} DZD</div>,
    },
    {
        accessorKey: "orders",
        header: "orders",
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("stock")}</div>
        ),
    },
    {
        accessorKey: "stock",
        header: "stock",
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("stock")}</div>
        ),
    },
    {
        accessorKey: "createdAt",
        header: () => (
            "date"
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
        header: () => (
            "Delete"
        ),
        cell: ({ row }) => {
            const id = row.original.id
            return <div>
                <EditActionsCell id={id} />
            </div>
        }
    },

    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            console.log(row)

            return (
                <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>

                        <DropdownMenuSeparator />
                        <DropdownMenuItem >View Product Orders</DropdownMenuItem>
                        <DropdownMenuItem>View Product Categories</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-700 dark:text-red-600 font-bold " >Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]