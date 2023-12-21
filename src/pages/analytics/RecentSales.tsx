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
        data.data.length === 0 ? <div className="w-full flex justify-center items-center" >no orders :/</div> : (
          data.data.map((order: Order, i) => {
            const { clientName, clientNumber, product } = order
            const { imageUrl, price } = product
            return (
              <>
                <div className="flex items-center cursor-pointer">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={imageUrl} alt="Avatar" />
                  </Avatar>
                  <div className="ms-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{clientName}</p>
                    <p className="flex gap-1 items-center text-sm text-muted-foreground">
                      <Phone size={15} />
                      <div>
                        {clientNumber}
                      </div>

                    </p>
                  </div>
                  <div className="ms-auto font-medium">
                    {new Intl.NumberFormat('en-DZ', {
                      style: 'currency',
                      currency: 'DZD'
                    }).format(price)}
                  </div>
                </div>
                {i !== data.data.length - 1 ? <Separator /> : null}
              </>
            )
          })
        )
      }
    </div>
  )
}
