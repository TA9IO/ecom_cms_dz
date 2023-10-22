import { getSelectedStore } from "@/app/features/stores/storeSlice"
import { useAppSelector } from "@/app/hooks"
import { StoreIcon } from "lucide-react"
import { Link } from "react-router-dom"

function TopSecion() {

    // const theme = localStorage.getItem("vite-ui-theme")

    // console.log(theme)
    const store = useAppSelector(getSelectedStore)
    return (

         <Link to={'/select-store'} className="w-full border-2 rounded-sm flex h-12 flex-shrink-0 items-center justify-between px-4 ">
            {store.name}
            <StoreIcon/>
            
                
            </Link>
         


    )
}

export default TopSecion