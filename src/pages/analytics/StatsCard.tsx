import { OrderStatus, useGetOrdersSummaryQuery } from "@/app/features/orders/ordersApiSlice"
import { useAppSelector } from "@/app/hooks"
import { CheckCircle, Package2, Undo2Icon } from "lucide-react"
import { useTranslation } from "react-i18next"
import { statuses } from "../orders/colums"

function StatsCard() {

    const { t } = useTranslation()
    const store = useAppSelector(state => state.store.selectedStore.id)
    const { isLoading, data } = useGetOrdersSummaryQuery(store)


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

    const mapData = [
        {
            status: OrderStatus.ORDER_PLACED,
            label: t('analytics.states.ORDER_PLACED'),
            icon: <Package2 />,
            get count() {
                const count = data.find((item) => item.status === this.status)?.count
                return count ? count : 0
            }
        },
        {
            status: OrderStatus.DELIVERED,
            label: t('analytics.states.DELIVERED'),
            icon: <CheckCircle />,
            get count() {
                const count = data.find((item) => item.status === this.status)?.count
                return count ? count : 0
            }
        },
        {
            status: OrderStatus.RETURNED,
            label: t('analytics.states.RETURNED'),
            icon: <Undo2Icon />,
            get count() {
                const count = data.find((item) => item.status === this.status)?.count
                return count ? count : 0
            }
        },
    ]
    return (
        <div className="mb-6">
            <h3 className="text-lg leading-6 font-medium">Last 30 days</h3>
            <dl className="py-2 mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {
                    mapData.map((item) => {
                        const { count, icon, status } = item
                        return (
                            <div key={status} className="cursor-pointer px-4 py-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] dark:border-gray-400 dark:border rounded-lg overflow-hidden sm:p-6">
                                <dt className="text-lg font-medium truncate ">
                                    {status}
                                </dt>
                                <dd className="flex items-center gap-2 mt-1 text-3xl font-semibold">
                                    {`${item.status == 'ORDER_PLACED' ? '+ ' : ''}${count}`}
                                    {icon}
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