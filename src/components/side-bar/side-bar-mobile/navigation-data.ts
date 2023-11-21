import { Box, Home, LayoutGrid, Shirt, Store } from 'lucide-react'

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
        href: "createProduct",
        icon: Box ,
        title: "create product"
    },
]