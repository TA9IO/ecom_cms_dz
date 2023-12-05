import { useTranslation } from "react-i18next"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { CircleDollarSign, Truck } from "lucide-react"

export function TotalPriceHeader() {

    const { t } = useTranslation()
    return (
        t('orders.header.totalPrice')

    )
}
export function TotalPriceCell({ productPrice, shippingPrice }) {
    return (
        <TooltipProvider delayDuration={0}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="cursor-pointer hover:underline" > {productPrice + shippingPrice} DA </div>
                </TooltipTrigger>
                <TooltipContent>
                    <p className="flex gap-2 leadin mb-2" ><CircleDollarSign size={20} /> {`product Price :${productPrice}  DA`}</p>
                    <p className="flex gap-2" ><Truck size={20} /> {`shipping Price : ${shippingPrice}  DA`}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    )
}
