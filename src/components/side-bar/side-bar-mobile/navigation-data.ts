import { FolderPlus, Home, Instagram, LayoutGrid, Package2, PlusSquare, Shirt, ShoppingCartIcon, Store } from 'lucide-react'

export const NAVIGATION_DATA = [
    {
        href: "/",
        icon: Home,
        title: "Dashboard"
    },
    {
        href: "/create-store",
        icon: Store,
        title: "Home"
    },
    {
        href: "categories",
        icon: LayoutGrid,
        title: "Categories"
    },

    {
        href: "Products",
        icon: Shirt ,
        title: "products"
    },
    {
        href: "inventory",
        icon: Package2 ,
        title: "Inventory"
    },
    {
        href: "createProduct",
        icon: FolderPlus ,
        title: "create product"
    },
    {
        href: "Brands",
        icon: Instagram ,
        title: "Brands"
    },
    {
        href: "orders",
        icon: ShoppingCartIcon ,
        title: "orders"
    },
    {
        href: "createOrder",
        icon: PlusSquare ,
        title: "create order"
    },
]