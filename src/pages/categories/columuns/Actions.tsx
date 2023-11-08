import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Delete, Edit, MoreHorizontal, Trash } from "lucide-react";

export function ActionsHeader() {
  const { t } = useTranslation()

  return (
    t("categories.header.action")
  )
}
export function ActionsCell(row) {
  const { t } = useTranslation()

  const payment = row.original

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {/* <DropdownMenuLabel>
          {
            t("categories.header.products")
          }
        </DropdownMenuLabel> */}
        <DropdownMenuItem className="justify-between" >{t("categories.row.actions.delete")} <Trash size={17} className="rtl:ms-4" /></DropdownMenuItem>
        <DropdownMenuItem className="justify-between">{t("categories.row.actions.edit")} <Edit size={15} className="rtl:ms-4" /> </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
