import { useGetProductsQuery } from "@/app/features/products/productsApiSlice"
import { useAppSelector } from "@/app/hooks"
import { columns } from "@/pages/products/columns"
import { ProductsDataTable } from "@/pages/products/data-table"
import { PaginationState } from "@tanstack/react-table"
import { useMemo, useState } from "react"

function Products() {
    const store = useAppSelector(state => state.store.selectedStore.id)
    const [page, setPage] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 5
    })

    const pagination = useMemo(
        () => ({
            pageIndex: page.pageIndex,
            pageSize: page.pageSize,
        }),
        [page.pageIndex, page.pageSize]
    )

    const { isLoading, data: products, isFetching } = useGetProductsQuery(`${store}?page=${page.pageIndex + 1}`)
    if (isLoading) {
        return "Loading..."
    }
    return (


        <ProductsDataTable
            columns={columns}
            data={products.data}
            pageCount={products.pageCount}
            pagination={pagination}
            setPagination={setPage}
            networkState={{ isLoading, isFetching }}
        />
    )
}

export default Products
