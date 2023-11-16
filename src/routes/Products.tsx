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
            setPagination={setPage}
            pagination={pagination}
            networkState={{ isLoading, isFetching }}
        />
    )
}

export default Products
// const data = [
//     {
//         id: 1,
//         name: 'Product A',
//         price: Math.floor(Math.random() * 10000),
//         description: 'This is product A description.',
//         stock: 50,
//         imageUrl: 'https://picsum.photos/200',
//         createdAt: new Date('2023-01-01'),
//         updatedAt: new Date('2023-01-10'),
//         isActive: true,
//         storeId: 101,
//     },
//     {
//         id: 2,
//         name: 'Product B',
//         price: Math.floor(Math.random() * 10000),
//         description: 'This is product B description.',
//         stock: 30,
//         imageUrl: 'https://picsum.photos/200',
//         createdAt: new Date('2023-02-01'),
//         updatedAt: new Date('2023-02-15'),
//         isActive: false,
//         storeId: 102,
//     },
//     {
//         id: 3,
//         name: 'Product C',
//         price: Math.floor(Math.random() * 10000),
//         description: 'This is product C description.',
//         stock: 20,
//         imageUrl: 'https://picsum.photos/200',
//         createdAt: new Date('2023-03-01'),
//         updatedAt: new Date('2023-03-20'),
//         isActive: true,
//         storeId: 103,
//     },
// ]