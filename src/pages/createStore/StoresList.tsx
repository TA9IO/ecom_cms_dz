import { Store } from "@/app/features/stores/storeSlice";
import { ScrollArea } from "@/components/ui/scroll-area"
import i18n from "@/i18n";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

function StoresList({ stores }) {
    return (
        <ScrollArea className="h-[85%]">
            <ul >
                {stores?.map((store: Store) => {
                    const { name, description, id } = store;
                    return (
                        /* Active: "bg-gray-100 text-gray-900" */
                        <Link
                            key={id}
                            to={`/dashboard/${id.toString()}/analytics`}
                            className="py-4 mx-3 mb-3 border border-gray-300 min-w-[20%]  group cursor-pointer select-none flex justify-between   items-center rounded-md p-2 hover:bg-gray-100 hover:text-gray-900 hover:shadow-[0_3px_10px_rgb(0,0,0,0.2)]">
                            <div className="flex justify-start items-center">
                                <img
                                    src="https://i.redd.it/meula3lmfce81.jpg"
                                    alt=""
                                    className="h-8 w-8 flex-none rounded-full"
                                />
                                <div className="ms-4" >
                                <span className="w-60 flex-auto truncate">{name}</span>
                                <div className="w-full  text-gray-500 text-xs">
                                    {description.length > 35
                                        ? description.slice(0, 50) + '...'
                                        : description
                                    }
                                </div>
                                </div>
                            </div>

                            <ChevronRight className="ms-3 hidden h-5 w-5 flex-none text-gray-400 group-hover:block group-hover:text-gray-900" />

                            

                        </Link>
                    );
                })}
            </ul>
        </ScrollArea>
    )
}

export default StoresList