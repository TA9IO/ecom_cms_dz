import { Payment, columns } from "@/pages/categories/columns"
import { DataTable } from "@/pages/categories/data-table"

const payment: Payment[] = [
        {
            id: "728ed52f",
            amount: 100,
            status: "pending",
            email: "m@example.com",
        },
        {
            id: "fezf",
            amount: 100,
            status: "pending",
            email: "m@example.com",
        },
        {
            id: "728fezfed52f",
            amount: 100,
            status: "pending",
            email: "m@example.com",
        },
        {
            id: "72fez8ed52f",
            amount: 100,
            status: "pending",
            email: "m@example.com",
        },
        // ...
    ]


export default function Categories() {
    const data = payment

    return (
        <div className="container mx-auto py-10">
            <DataTable columns={columns} data={data} />
        </div>
    )
}
