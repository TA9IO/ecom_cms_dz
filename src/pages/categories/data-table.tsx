import {
    ColumnDef,
    OnChangeFn,
    PaginationState,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useTranslation } from "react-i18next"
import { CreateCategoryDialog } from "./CreateCategoryDialog"

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[],
    pageCount: number,
    setPagination: OnChangeFn<PaginationState>,
    pagination,
    networkState: { isLoading: boolean, isFetching: boolean }
}

export function DataTable<TData, TValue>({
    columns,
    data,
    pageCount,
    setPagination,
    pagination,
    networkState
}: DataTableProps<TData, TValue>,) {

    const table = useReactTable({
        data,
        columns,
        pageCount,
        getCoreRowModel: getCoreRowModel(),
        onPaginationChange: setPagination,
        state: {
            pagination: { ...pagination }
        },
        manualPagination: true,

    })

    const { isFetching } = networkState
    const { t } = useTranslation()
    return (
        <>
            <CreateCategoryDialog />

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => {
                            return (
                                <TableRow
                                    key={headerGroup.id}
                                >
                                    {headerGroup.headers.map(header => {
                                        return (
                                            <TableHead key={header.index} >
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )
                                                }
                                            </TableHead>
                                        )
                                    })}
                                </TableRow>
                            )
                        })}
                    </TableHeader>

                    {
                        isFetching ? (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    <div className="animate-pulse flex flex-col items-center gap-4 w-full text-center">
                                        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                                        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                                        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                                        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                                        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            <TableBody>
                                {
                                    table.getRowModel().rows.length ? (
                                        table.getRowModel().rows.map((row) => (
                                            <TableRow
                                                key={row.id}
                                            // data-state={row.getIsSelected() && "selected"}
                                            >
                                                {row.getVisibleCells().map((cell) => (
                                                    <TableCell key={Math.random()}>
                                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={columns.length} className="h-24 text-center">
                                                No results.
                                            </TableCell>
                                        </TableRow>
                                    )
                                }
                            </TableBody>
                        )
                    }
                </Table>
                <div className="flex items-center justify-between px-4 py-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        {t("categories.pagination.previous")}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        {t("categories.pagination.next")}

                    </Button>
                </div>
            </div>
        </>
    )
}

export default DataTable