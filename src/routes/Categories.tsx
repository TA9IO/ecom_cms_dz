import { useGetCategoriesQuery } from "@/app/features/categories/categoriesApiSlice"
import { useAppSelector } from "@/app/hooks"
import { CreateCategoryDialog } from "@/pages/categories/CreateCategoryDialog"
import { columns } from "@/pages/categories/columns"
import DataTable from "@/pages/categories/data-table"
import { PaginationState } from "@tanstack/react-table"
import { useMemo, useState } from "react"

export default function Categories() {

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

    const { isLoading, data: categoreis, isFetching } = useGetCategoriesQuery(`${store}?page=${page.pageIndex + 1}`)
    console.log(categoreis)
    return (
        <div className="container mx-auto py-10" >
            <CreateCategoryDialog/>
            {/* <div className="bo">{JSON.stringify(isFetching)}</div>
            <div className="bo">{JSON.stringify(isLoading)}</div> */}
            {/* {isError && JSON.stringify(error)} */}
            {
                isLoading ? "Loading..." : <DataTable
                    columns={columns}
                    data={categoreis.data}
                    pageCount={categoreis.pageCount}
                    setPagination={setPage}
                    pagination={pagination}
                    networkState={{isLoading, isFetching}}
                />
            }

            {/* {isLoading ? <h2>Loading...</h2> : JSON.stringify(data)} */}
            {/* <button onClick={() => setPage((prev) => prev + 1)} >next</button> */}
        </div>
    )
}
