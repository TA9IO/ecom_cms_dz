import { AreaChartIcon, CopyPlusIcon, FolderPlus, Instagram, LayoutGrid, Package2, PlusSquare, Shirt, ShoppingCartIcon, Store } from 'lucide-react'

export const NAVIGATION_DATA = [
    {
        href: "/",
        icon: Store,
        label: "home"
    },
    {
        href: "analytics", 
        icon: AreaChartIcon,
        label: "analytics"
    },
    {
        href: "orders",
        icon: ShoppingCartIcon ,
        label: "orders"
    },
    {
        href: "createOrder",
        icon: PlusSquare ,
        label: "create order"
    },
    {
        href: "Products",
        icon: Shirt ,
        label: "products"
    },
    {
        href: "createProduct",
        icon: FolderPlus ,
        label: "createProduct"
    },
    {
        href: "categories",
        icon: LayoutGrid,
        label: "categories"
    },

    {
        href: "Brands",
        icon: Instagram ,
        label: "brands"
    },
    {
        href: "inventory",
        icon: Package2 ,
        label: "inventory"
    },
    {
        href: "/create-store",
        icon: CopyPlusIcon ,
        label: "create store"
    },
    

]