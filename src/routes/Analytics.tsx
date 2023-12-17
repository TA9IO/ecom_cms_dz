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
import { useTranslation } from "react-i18next";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";


function Analytics() {

    const { t } = useTranslation()
    const store = useAppSelector(state => state.store.selectedStore.id)

    const { isLoading: ordersLoading, data: orders, } = useGetOrdersQuery(`${store}?page=${1}&status=ORDER_PLACED`)
    const { isLoading: chartLoading, data: chartData } = useGetOrdersCountQuery(store)
    return (
        <>
            <StatsCard />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>{t('analytics.chart.title')}</CardTitle>
                        <CardDescription>
                            {t('analytics.chart.description')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <BarChart isLoading={chartLoading} data={chartData} />
                    </CardContent>
                </Card>
                <Card className="lg:col-span-3 col-span-4 ">
                    <CardHeader>
                        <CardTitle >
                        <Link to={'orders'} className="flex items-center gap-2 hover:underline">
                            {t('analytics.recentSales.title')}
                            <ExternalLink />
                        </Link>
                        </CardTitle>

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