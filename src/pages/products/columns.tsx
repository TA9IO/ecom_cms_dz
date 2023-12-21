import { Button } from "@/components/ui/button";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import ActionsRow from "./columns/Actions";
import { DateHeader } from "./columns/Date";
import { EditCell, EditHeader } from "./columns/Edit";
import { ImageHeader } from "./columns/Image";
import { NameHeader, NameRow } from "./columns/Name";
import { OrdersHeader } from "./columns/Orders";
import { PriceHeader, PriceRow } from "./columns/Price";
import { StockHeader } from "./columns/Stock";
import { Category } from "@/app/features/categories/categoriesSlice";


// TODO: edit to the real product this is a copy from category
export interface Product {
    categories: Category[];
    id: string;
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
        header: () => (
            <ImageHeader />
        ),
        cell: ({ row }) => (
            <div className="w-14 h-14">
                <img src={row.getValue("imageUrl")} className="capitalize border-[1px] h-14 w-14 rounded-sm"></img>

            </div>
        ),
    },
    {
        accessorKey: "name",
        header: () => (
            <NameHeader />
        ),
        cell: ({ row }) => {
            
            const id = row.original.id
            const name = row.original.name

            return <div>
                <NameRow id={id} name={name}/>
            </div>
        },
    },
    {
        accessorKey: "price",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    <PriceHeader />
                    <ArrowUpDown className="ms-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const id = row.original.id
            const price = row.original.price

            return <div>
                <PriceRow id={id} price={price}/>
            </div>
        }
    },
    // {
    //     accessorKey: "orders",
    //     header: () => (
    //         <OrdersHeader />
    //     ),
    //     cell: ({ row }) => (
    //         <div className="capitalize">{row.getValue("stock")}</div>
    //     ),
    // },
    {
        accessorKey: "stock",
        header: () => (
            <StockHeader />
        ),
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("stock")}</div>
        ),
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
        id: "edit",
        header: () => (
            <EditHeader />
        ),
        cell: ({ row }) => {
            const id = row.original.id
            return <div>
                <EditCell id={id} />
            </div>
        }
    },

    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            const id = row.original.id
            const categories = row.original.categories
            const name = row.original.name
            return <ActionsRow id={id} categories={categories} name= {name}/>
        }

    },
]