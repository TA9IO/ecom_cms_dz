import React, { useState } from "react";
import { XCircleIcon } from "lucide-react";
import Navigation from "./side-bar-desktop/navigation";
import TopSecion from "./side-bar-desktop/top-section";
import NavigationMobile from "./side-bar-mobile/navigation-mobile";
import TopSectionMobile from "./side-bar-mobile/top-section-mobile";

function Sidebar() {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const toggleMobileSidebar = () => {
        setIsMobileSidebarOpen(!isMobileSidebarOpen);
    };

    return (
        <>
            {!isMobileSidebarOpen && <button
                type="button"
                className="md:hidden fixed top-0 left-0 z-50 h-16 w-14  bg-gray-600 bg-opacity-0"
                onClick={toggleMobileSidebar}
            >
                <span className="sr-only">Toggle mobile sidebar</span>
            </button>}
            {/** Mobile Sidebar */}
            {isMobileSidebarOpen && (
                <div
                    className="fixed inset-0 flex z-40 md:hidden"
                    role="dialog"
                    aria-modal="true"
                >
                    {/* background */}
                    <div
                        className="fixed inset-0 bg-gray-600 bg-opacity-75"
                        aria-hidden="true"
                    ></div>

                    {/* Mobile Sidebar Content */}
                    <div className="relative flex-1 flex flex-col max-w-xs w-full pt-5 pb-4 bg-background">
                        <div className="absolute top-0 right-0 -me-12 pt-2">
                            <button
                                type="button"
                                className="ms-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                                onClick={toggleMobileSidebar} // Close mobile sidebar
                            >
                                <span className="sr-only">Close sidebar</span>
                                {/* Heroicon name: outline/x */}
                                <XCircleIcon className="text-white" size={30} />
                            </button>
                        </div>
                        <TopSectionMobile />
                        <NavigationMobile />
                    </div>
                    <div className="flex-shrink-0 w-14" aria-hidden="true">
                        {/* Dummy element to force sidebar to shrink to fit close icon */}
                    </div>
                </div>
            )}

            {/** Static SideBar For DeskTop */}
            <div className="border-e-2 p-4 hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
                {/* Sidebar component, swap this element with another sidebar if you like */}
                <div className="flex min-h-0 flex-1 flex-col bg-background">
                    <TopSecion />
                    <Navigation />
                </div>
            </div>
        </>
    );
}

export default Sidebar;
