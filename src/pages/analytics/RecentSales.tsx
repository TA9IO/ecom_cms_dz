import { Order } from "@/app/features/orders/ordersApiSlice"
import {
  Avatar,
  AvatarImage
} from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Phone } from "lucide-react"

export default function RecentSales({ isLoading, data }) {

  if (isLoading) {
    return (
      <div className="animate-pulse flex flex-col items-center gap-4 w-full text-center">
        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
        <div className="h-12 bg-slate-300 dark:bg-slate-800 w-full rounded-md"></div>
      </div>
    )
  }
  return (
    <div className="space-y-4">

      {
        data.data.map((order: Order, i) => {
          const { clientName, clientNumber, product } = order
          const { imageUrl, price } = product
          return (
          <>
            <div className="flex items-center cursor-pointer">
              <Avatar className="h-9 w-9">
                <AvatarImage src={imageUrl} alt="Avatar" />
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{clientName}</p>
                <p className="flex gap-1 items-center text-sm text-muted-foreground">
                  <Phone size={15} />
                  <div>
                    {clientNumber}
                  </div>

                </p>
              </div>
              <div className="ml-auto font-medium">{price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} DZD</div>
            </div>
          {i !== data.data.length - 1 ? <Separator/> : null }
          </>
          )
        })
      }
    </div>
  )
}
