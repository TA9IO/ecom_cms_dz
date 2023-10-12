import { ComboboxDemo } from "@/components/store-toggle"
function TopSecion() {

    // const theme = localStorage.getItem("vite-ui-theme")
    // console.log(theme)
    return (
        <>
        {/**
         <div className="flex h-16 flex-shrink-0 items-center">
                <img
                    className="h-8 w-auto"
                    src={`https://tailwindui.com/img/logos/workflow-logo-indigo-${theme == "dark" ? "600-mark-gray-800" : "500-mark-white"}-text.svg`}
                    alt="Workflow"
                />
            </div>
         
         
        */}
            <ComboboxDemo/>
            </>

    )
}

export default TopSecion