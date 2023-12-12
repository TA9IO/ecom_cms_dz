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
function Analytics() {
    return (
        <>
            <StatsCard />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <BarChart />
                    </CardContent>
                </Card>
                <Card className="lg:col-span-3 col-span-4 ">
                    <CardHeader>
                        <CardTitle>Recent Sales</CardTitle>
                        <CardDescription>
                            You made 265 sales this month.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RecentSales />
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

export default Analytics