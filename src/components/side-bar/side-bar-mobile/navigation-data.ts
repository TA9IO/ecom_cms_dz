import { AreaChartIcon, FolderPlus, Instagram, LayoutGrid, Package2, PlusSquare, Shirt, ShoppingCartIcon, Store } from 'lucide-react'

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
    // {
    //     href: "/create-store",
    //     icon: Store,
    //     label: "home"
    // },
    {
        href: "categories",
        icon: LayoutGrid,
        label: "categories"
    },

    {
        href: "Products",
        icon: Shirt ,
        label: "products"
    },
    {
        href: "inventory",
        icon: Package2 ,
        label: "inventory"
    },
    {
        href: "createProduct",
        icon: FolderPlus ,
        label: "createProduct"
    },
    {
        href: "Brands",
        icon: Instagram ,
        label: "brands"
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
]