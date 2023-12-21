import {
  ColumnDef,
  OnChangeFn,
  PaginationState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useTranslation } from "react-i18next"
import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { PlusCircleIcon } from "lucide-react"



interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[],
  pageCount: number,
  setPagination: OnChangeFn<PaginationState>,
  pagination,
  networkState: { isLoading: boolean, isFetching: boolean }
}


export function ProductsDataTable<TData, TValue>({
  columns,
  data,
  pageCount,
  setPagination,
  pagination,
  networkState
}: DataTableProps<TData, TValue>,) {


  const [sorting, setSorting] = useState<SortingState>([])

  const table = useReactTable({
    data,
    columns,
    pageCount,
    getCoreRowModel: getCoreRowModel(),
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    state: {
      pagination: { ...pagination },
      sorting
    },
    manualPagination: true,

  })
  const { t } = useTranslation()

  const { isFetching } = networkState
  const location = useLocation()
  return (
    <div className="w-full">
      <Button asChild className="mb-4" variant="outline">
        <Link to={"/create-product"} >
          {t("products.createButton")}
          {/* {JSON.stringify(location.pathname.split('/').at(-1))} */}
          <PlusCircleIcon size={25} className="ps-2" />
        </Link>
      </Button>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          {
            isFetching ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <div className="animate-pulse flex flex-col items-center gap-4 w-full text-center">
                    <div className="h-16 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                    <div className="h-16 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                    <div className="h-16 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                    <div className="h-16 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                    <div className="h-16 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            )
          }

        </Table>
      </div>
      <div className="flex items-center justify-between py-4">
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
  )
}
