import { Check, ChevronsUpDown } from "lucide-react"
import * as React from "react"

import { Store, getSelectedStore, selectStoreData, setSelectedStoreData } from "@/app/features/stores/storeSlice"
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


export function ComboboxDemo() {
  const [open, setOpen] = React.useState(false)

  const dispatch = useAppDispatch()

  const stores = useAppSelector(selectStoreData)
  const selectedStore = useAppSelector(getSelectedStore)
  console.log(stores)
  console.log({ selectedStore })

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
            ? stores.find((s: Store) => s.id == selectedStore.id)?.id
            : "Select store..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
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
                style={{color: `${store.id === selectedStore.id ? "red" : "white"}`}}
                onSelect={(currentStore) => {
                  console.log({ currentStore, store: store.id })
                  dispatch(setSelectedStoreData(stores.find(store => store.id.toString() == currentStore)))

                  setOpen(false)
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    store.id === selectedStore.id ? "opacity-100" : "opacity-0"
                  )}
                />
                {store.id}
              </CommandItem>
            ))}
          </CommandGroup>

        </Command>
      </PopoverContent>
    </Popover>
  )
}
