import { useTranslation } from "react-i18next"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

export function ProductHeader() {
    const { t } = useTranslation()

    return (
        <div>{t('orders.header.product')}</div>
    )
}


export function ProductCell({ product }) {
    const { t } = useTranslation()
    return (

        <TooltipProvider delayDuration={0}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="cursor-pointer w-14 h-14">
                        <img src={product.imageUrl} className="capitalize border-[1px] h-14 w-14 rounded-sm"></img>

                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <div className="flex">

                        <div className="flex flex-col ms-3 justify-around">
                            <div>
                                <span className="capitalize" > {t("orders.row.product.name")} : </span>
                                {product.name.length > 15
                                    ? `${product.name.substring(0, 30)}...`
                                    : product.name}
                            </div>
                            <div  className="uppercase" >{t("orders.row.product.price")} : {product.price} DA</div>
                        </div>
                    </div>

                </TooltipContent>
            </Tooltip>
        </TooltipProvider>


    )
}
