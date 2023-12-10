import { Category } from "@/app/features/categories/categoriesSlice";
import { ColumnDef } from "@tanstack/react-table";
import { BrandIDRow } from "./columns/ID";
import { NameHeader } from "./columns/Name";
import { DateHeader } from "./columns/Date";
import { ProductsCell, ProductsHeader } from "./columns/Products";
import { DeleteActionsCell, DeleteHeader, EditActionsCell, EditHeader } from "./columns/Actions";


export const columns: ColumnDef<Category>[] = [
    {
        accessorKey: "id",
        header: "ID",
        cell: ({ row }) => (
            <BrandIDRow id={row.original.id.toString()} />
        )
    },
    {
        accessorKey: "name",
        header: () => (
            <NameHeader />
        )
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
        id: "products count",
        header: () => (
            <ProductsHeader />
        ),

        cell: () => (
            <ProductsCell />
        ),
    },

    {
        id: "actions",
        header: () => (
            <EditHeader />
        ),
        cell: ({ row }) => {
            const id = row.original.id
            const name = row.original.name

            return <div>
                <EditActionsCell id={id} name={name} />
            </div>
        }
    },
    {
        id: "actions",
        header: () => (
            <DeleteHeader />
        ),
        cell: ({ row }) => {
            const id = row.original.id
            return <div>
                <DeleteActionsCell id={id} />
            </div>
        }
    },
]