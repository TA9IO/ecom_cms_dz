import BarChart from "@/pages/analytics/BarChart";
import RecentSales from "@/pages/analytics/RecentSales";
import StatsCard from "@/pages/analytics/StatsCard";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { useAppSelector } from "@/app/hooks";
import { useGetOrdersCountQuery, useGetOrdersQuery } from "@/app/features/orders/ordersApiSlice";


function Analytics() {

    const store = useAppSelector(state => state.store.selectedStore.id)

    const { isLoading: ordersLoading, data: orders, } = useGetOrdersQuery(`${store}?page=${1}&status=ORDER_PLACED`)
    const { isLoading: chartLoading, data: chartData } = useGetOrdersCountQuery(store)
    return (
        <>
            <StatsCard />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Overview</CardTitle>
                        <CardDescription>
                            You made 265 sales this month.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <BarChart isLoading={chartLoading} data={chartData} />
                    </CardContent>
                </Card>
                <Card className="lg:col-span-3 col-span-4 ">
                    <CardHeader>
                        <CardTitle>Recent Sales</CardTitle>

                    </CardHeader>
                    <CardContent>
                        <RecentSales isLoading={ordersLoading} data={orders} />
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

export default Analytics