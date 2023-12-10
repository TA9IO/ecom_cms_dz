import { useGetBrandsQuery } from "@/app/features/brands/brandsApiSlice"
import { useAppSelector } from "@/app/hooks"
import { columns } from "@/pages/brands/columns"
import DataTable from "@/pages/brands/data-table"
import { CreateBrandDialog } from "@/pages/categories/CreateBrandDialog"
import { PaginationState } from "@tanstack/react-table"
import { useMemo, useState } from "react"

export default function Brands() {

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

    const { isLoading, data: brands, isFetching } = useGetBrandsQuery(`${store}?page=${page.pageIndex + 1}`)
    return (
        <div className="container mx-auto py-10" >
            <CreateBrandDialog />
            {
                isLoading ? "Loading..." : <DataTable
                    columns={columns}
                    data={brands.data}
                    pageCount={brands.pageCount}
                    setPagination={setPage}
                    pagination={pagination}
                    networkState={{ isLoading, isFetching }}
                />
            }

            {/* {isLoading ? <h2>Loading...</h2> : JSON.stringify(data)} */}
            {/* <button onClick={() => setPage((prev) => prev + 1)} >next</button> */}
        </div>
    )
}
