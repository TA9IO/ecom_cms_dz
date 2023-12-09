
import { useGetProductsQuery } from "@/app/features/products/productsApiSlice";
import { useAppSelector } from "@/app/hooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import useDebounce from "@/hooks/useDebounce";
import { ArrowLeft, ArrowRight, Shirt } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function OrderProduct({ form }) {
    const { t } = useTranslation()
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [page, setPage] = useState(1)
    const [search, setSearch] = useState("")
    const debouncedSearchValue = useDebounce(search, 700)
    const store = useAppSelector(state => state.store.selectedStore.id)
    const { isLoading, isFetching, data: products } = useGetProductsQuery(`${store}?page=${page}&search=${debouncedSearchValue}`)
    return (
        <>
            {
                isLoading ? (<div className=" animate-pulse mt-4 flex justify-between items-center">
                    <div>
                        <div className="h-4 bg-gray-300 rounded-full dark:bg-gray-600 w-48 mb-2.5"></div>
                        <div className="w-64 h-2.5 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                    </div>
                    <div className="h-4 bg-gray-300 rounded-full dark:bg-gray-700 w-12"></div>
                </div>) :

                    <Popover modal={true} >
                        <PopoverTrigger asChild>
                            <Button className="w-full" variant="outline">Select a product</Button>
                        </PopoverTrigger>
                        {form.watch("product") ?

                            <div

                                className="flex items-start py-6 space-x-4  cursor-pointer "
                            >
                                <img
                                    src={selectedProduct.imageUrl}
                                    alt="Moss green canvas compact backpack with double top zipper, zipper front pouch, and matching carry handle and backpack straps."
                                    className="flex-none w-20 h-20 rounded-md object-center object-cover"
                                />
                                <div className="flex-auto space-y-1">
                                    <h3>{selectedProduct.name.length > 15
                                        ? `${selectedProduct.name.substring(0, 20)}...`
                                        : selectedProduct.name}</h3>
                                    <p className="text-gray-500">{selectedProduct.stock}</p>
                                    <p className="text-gray-500">5L</p>
                                </div>
                                <p className="flex-none text-base font-medium">{selectedProduct.price} DA</p>
                            </div>
                            :
                            <div className="cursor-pointer capitalize border-2 border-dotted h-24 rounded-md mt-6 flex justify-center items-center">
                                please select a product <Shirt className="ms-2" />

                            </div>

                        }

                        <PopoverContent className="w-96 pe-0">
                            <Input className="capitalize w-[22rem]" placeholder={"enter"} value={search} onChange={(e) => {
                                setPage(1)
                                setSearch(e.target.value)
                            }} />

                            {isFetching ?
                                <div className="flex flex-row justify-center items-center gap-4 h-72  pe-4">
                                    <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.0s]"></div>
                                    <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.1s]"></div>
                                    <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.2s]"></div>
                                </div>
                                : (<ScrollArea className="h-72  pe-4">
                                    {products.data.map((product) => {

                                        const { imageUrl, name, stock, price, id } = product
                                        return (
                                            <div
                                                key={id}
                                                onClick={
                                                    () => {
                                                        form.setValue('product', id)
                                                        setSelectedProduct(products.data.find((p) => p.id === id))
                                                    }
                                                }
                                                className="flex items-start py-6 space-x-4 border-b cursor-pointer"
                                            >
                                                <img
                                                    src={imageUrl}
                                                    alt="Moss green canvas compact backpack with double top zipper, zipper front pouch, and matching carry handle and backpack straps."
                                                    className="flex-none w-20 h-20 rounded-md object-center object-cover"
                                                />
                                                <div className="flex-auto space-y-1">
                                                    <h3>{name.length > 15
                                                        ? `${name.substring(0, 20)}...`
                                                        : name}</h3>
                                                    <p className="text-gray-500">{stock}</p>
                                                    <p className="text-gray-500">5L</p>
                                                </div>
                                                <p className="flex-none text-base font-medium">{price} DA</p>
                                            </div>
                                        )
                                    })}
                                    <div className="flex justify-between items-center gap-1">
                                        <Button type="button" className="p-0 " variant="link" >
                                            <ArrowLeft onClick={() => {
                                                if (page > 1) {
                                                    setPage(prev => prev - 1)
                                                }
                                            }} className="cursor-pointer" />
                                        </Button>
                                        {page}
                                        -
                                        {products.pageCount}
                                        <ArrowRight onClick={() => {
                                            if (products.pageCount !== page && products.pageCount !== 0) {
                                                setPage(prev => prev + 1)
                                            }
                                        }} className="cursor-pointer" />
                                    </div>
                                </ScrollArea>)
                            }
                        </PopoverContent>
                    </Popover>


            }


        </>
    )
}

export default OrderProduct