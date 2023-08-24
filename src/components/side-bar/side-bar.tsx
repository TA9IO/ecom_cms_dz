import { XCircleIcon } from "lucide-react"
import Navigation from "./side-bar-desktop/navigation"
import TopSecion from "./side-bar-desktop/top-section"
import NavigationMobile from "./side-bar-mobile/navigation-mobile"
import TopSectionMobile from "./side-bar-mobile/top-section-mobile"
import { ModeToggle } from "../mode-toggle"
import LanguageToggle from "../language-toggle"
function Sidebar() {

    return (

        <>
            <div
                className="fixed inset-0 flex z-40 md:hidden"
                role="dialog"
                aria-modal="true"
            >
                {/*
Off-canvas menu overlay, show/hide based on off-canvas menu state.

Entering: "transition-opacity ease-linear duration-300"
  From: "opacity-0"
  To: "opacity-100"
Leaving: "transition-opacity ease-linear duration-300"
  From: "opacity-100"
  To: "opacity-0"
    */}
                <div className="fixed inset-0 bg-gray-600 bg-opacity-75" aria-hidden="true" />
                {/*
Off-canvas menu, show/hide based on off-canvas menu state.

Entering: "transition ease-in-out duration-300 transform"
  From: "-translate-x-full"
  To: "translate-x-0"
Leaving: "transition ease-in-out duration-300 transform"
  From: "translate-x-0"
  To: "-translate-x-full"
    */}
                <div className="relative flex-1 flex flex-col max-w-xs w-full pt-5 pb-4 bg-gray-800">
                    {/*
  Close button, show/hide based on off-canvas menu state.

  Entering: "ease-in-out duration-300"
    From: "opacity-0"
    To: "opacity-100"
  Leaving: "ease-in-out duration-300"
    From: "opacity-100"
    To: "opacity-0"
*/}
                    <div className="absolute top-0 right-0 -me-12 pt-2">
                    
                        <button
                            type="button"
                            className="ms-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        >
                            <span className="sr-only">Close sidebar</span>
                            {/* Heroicon name: outline/x */}
                            <XCircleIcon
                                className=" text-white"
                                size={30}
                            />
                        </button>
                    </div>
                    <TopSectionMobile />
                    <NavigationMobile />
                </div>
                <div className="flex-shrink-0 w-14" aria-hidden="true">
                    {/* Dummy element to force sidebar to shrink to fit close icon */}
                </div>
            </div>




            {/**  Static SideBar For DeskTop **/}

            <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
                {/* Sidebar component, swap this element with another sidebar if you like */}
                <div className="flex min-h-0 flex-1 flex-col bg-gray-800">
                    <TopSecion />
                    <Navigation />
                </div>
            </div>
        </>

    )
}

export default Sidebar