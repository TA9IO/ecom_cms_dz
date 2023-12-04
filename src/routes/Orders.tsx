import { OrdersDataTable } from "@/pages/orders/data-table"
import {columns} from '@/pages/orders/colums'
import { useGetOrdersQuery } from "@/app/features/orders/ordersApiSlice"
import { useAppSelector } from "@/app/hooks"
import { PaginationState } from "@tanstack/react-table"
import { useMemo, useState } from "react"

export default function Orders() {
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
      
const filterValues = useAppSelector(state => state.orders.filterValues)      
  const { isLoading, data: orders, isFetching } = 
            useGetOrdersQuery(
                `${store}?page=${page.pageIndex + 1}${filterValues.length > 0 ? `&status=${filterValues.join(',')}` : ''}`

            )
            
  if (isLoading) {
      return "Loading..."
  }


  
return (
<>
{/* {JSON.stringify((filterValues.join(',')))} */}
  <OrdersDataTable
      columns={columns} 
      data={orders.data}
      pageCount={orders.pageCount}
      pagination={pagination}
      setPagination={setPage}
      networkState={{ isLoading, isFetching }}
      />
      </>
)

  
}


// import { useGetOrdersQuery } from "@/app/features/orders/ordersApiSlice"
// import { useAppSelector } from "@/app/hooks"
// import { PaginationState } from "@tanstack/react-table"
// import { useMemo, useState } from "react"

// function Orders() {

//   enum OrderStatus {

//     // FAILED_DELIVERY = 'failed_delivery',
//     ORDER_PLACED = 'ORDER_PLACED',
//     CONFIRMED = 'CONFIRMED',
//     CANCELED = 'CANCELED',

//     SHIPPED = 'SHIPPED',
//     PENDING = 'PENDING',

//     RETURNED = 'RETURNED',
//     DELIVERED = 'DELIVERED',

//     SUSPECTED_SPAM = 'SPAM',

// }

//   const store = useAppSelector(state => state.store.selectedStore.id)
//   const [page, setPage] = useState<PaginationState>({
//       pageIndex: 0,
//       pageSize: 5
//   })

//   const pagination = useMemo(
//       () => ({
//           pageIndex: page.pageIndex,
//           pageSize: page.pageSize,
//       }),
//       [page.pageIndex, page.pageSize]
//   )

//   const { isLoading, data: orders, isFetching } = useGetOrdersQuery(`${store}?page=${page.pageIndex + 1}`)
//   if (isLoading) {
//       return "Loading..."
//   }
//   return (
    
//     <OrdersDataTable
//     columns={columns}
//     data={products.data}
//     pageCount={products.pageCount}
//     setPagination={setPage}
//     pagination={pagination}
//     networkState={{ isLoading, isFetching }}
// />
//   )
// }

// export default Orders