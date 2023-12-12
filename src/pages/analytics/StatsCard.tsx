import { CheckCircle, Package2, Undo2Icon } from "lucide-react"

function StatsCard() {
    return (
        <div className="mb-6">
            <h3 className="text-lg leading-6 font-medium">Last 30 days</h3>
            <dl className="py-2 mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="cursor-pointer px-4 py-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] dark:border-gray-400 dark:border rounded-lg overflow-hidden sm:p-6">
                    <dt className="text-lg font-medium truncate ">
                        New Orders
                    </dt>
                    <dd className="flex items-center gap-2 mt-1 text-3xl font-semibold">
                        +12
                        <CheckCircle />
                    </dd>
                </div>
                <div className="cursor-pointer px-4 py-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] dark:border-gray-400 dark:border rounded-lg overflow-hidden sm:p-6">
                    <dt className="text-lg font-medium truncate">
                        Delivered

                    </dt>
                    <dd className="flex items-center gap-2 mt-1 text-3xl font-semibold">
                        48
                        <Package2 />
                    </dd>
                </div>
                <div className="cursor-pointer px-4 py-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] dark:border-gray-400 dark:border rounded-lg overflow-hidden sm:p-6">
                    <dt className="text-lg font-medium truncate">
                        Returned
                    </dt>
                    <dd className="flex items-center gap-2 mt-1 text-3xl font-semibold">
                        13
                        <Undo2Icon />
                    </dd>
                </div>
            </dl>
        </div>

    )
}

export default StatsCard