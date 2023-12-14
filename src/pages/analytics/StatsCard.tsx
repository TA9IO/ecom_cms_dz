import { useGetOrdersSummaryQuery } from "@/app/features/orders/ordersApiSlice"
import { useAppSelector } from "@/app/hooks"
import { CheckCircle, Package2, Undo2Icon } from "lucide-react"

function StatsCard() {
    const store = useAppSelector(state => state.store.selectedStore.id)

    const { isLoading, data } = useGetOrdersSummaryQuery(store)

    const statusTranslations = {
        ORDER_PLACED: 'ORDER_PLACED',
        DELIVERED: "DELIVERED",
        RETURNED: "RETURNED"
    };

    const statusIcons = {
        ORDER_PLACED: <Package2 />,
        DELIVERED: <CheckCircle />,
        RETURNED: <Undo2Icon />,
        // Add more icons as needed
    };
    const customOrder = ['ORDER_PLACED', 'DELIVERED', 'RETURNED'];


    if (isLoading) {
        return (
            <>
                <h3 className="text-lg leading-6 font-medium">Last 30 days</h3>
                <div className="py-2 mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3 mb-6">
                    <div className="h-32 w-full rounded-lg bg-slate-300 dark:bg-slate-800 animate-pulse [animation-delay:.0s]"></div>
                    <div className="h-32 w-full rounded-lg bg-slate-300 dark:bg-slate-800 animate-pulse [animation-delay:.1s]"></div>
                    <div className="h-32 w-full rounded-lg bg-slate-300 dark:bg-slate-800 animate-pulse [animation-delay:.2s]"></div>
                </div>
            </>
        )
    }
    // Sort the data array based on the custom order
    
    const sortedData = [...data].sort(
        (a, b) => customOrder.indexOf(a.status) - customOrder.indexOf(b.status)
      );

    return (
        <div className="mb-6">
            <h3 className="text-lg leading-6 font-medium">Last 30 days</h3>
            <dl className="py-2 mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {
                    sortedData.map((item) => {
                        return (
                            <div className="cursor-pointer px-4 py-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] dark:border-gray-400 dark:border rounded-lg overflow-hidden sm:p-6">
                                <dt className="text-lg font-medium truncate ">
                                    {statusTranslations[item.status]}
                                </dt>
                                <dd className="flex items-center gap-2 mt-1 text-3xl font-semibold">
                                    {`${item.status == 'ORDER_PLACED' ? '+' : ''}${item.count}`}
                                    {statusIcons[item.status]}
                                </dd>
                            </div>
                        )
                    })
                }
            </dl>
        </div>

    )
}

export default StatsCard