import { Check, ChevronsUpDown } from "lucide-react"
import * as React from "react"

import { useGetStoresQuery } from "@/app/features/stores/storeApiSlice"
import { Store, getSelectedStore, setSelectedStoreData } from "@/app/features/stores/storeSlice"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useNavigate } from "react-router-dom"
import { apiSlice } from "@/app/api/apiSlice"



// const stores = useAppSelector(selectStoreData)
export function ComboboxDemo() {
  const [open, setOpen] = React.useState(false)
  const [changingStore, setChangingStore] = React.useState(false)

  const dispatch = useAppDispatch()

  const { data: stores, isLoading } = useGetStoresQuery('')
  const selectedStore = useAppSelector(getSelectedStore)
  const navigate = useNavigate()
  console.log(stores)

  if (isLoading) {
    return <h2>Loding stores...</h2>

  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {selectedStore
            ? stores.find((s: Store) => s.id == selectedStore.id)?.name
            : "Select store..."}
          <ChevronsUpDown className="ms-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search framework..." />
          <CommandEmpty>No framework found.</CommandEmpty>


          <CommandGroup>
            {stores && stores.map((store) => (
              <CommandItem
                key={store.id}
                onSelect={() => {
                  setChangingStore(true)
                  dispatch(setSelectedStoreData(stores.find(s => s.id == store.id)))
                  navigate(`/dashboard/${store.id}`)
                  // dispatch(apiSlice.util.invalidateTags(['store']))

                  setOpen(false)
                  setChangingStore(false)
                }}
                slot="hello"
              >
                <Check
                  className={cn(
                    "me-2 h-4 w-4",
                    store.id === selectedStore.id ? "opacity-100" : "opacity-0"
                  )}
                />
                {store.name}
              </CommandItem>
            ))}
          </CommandGroup>

        </Command>
      </PopoverContent>
    </Popover>
  )
}
