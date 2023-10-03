import { Moon, Sun, Laptop} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTranslation, } from 'react-i18next';

export function ModeToggle() {

  const { t } = useTranslation();
  const { setTheme } = useTheme()
  const themes = [
    {
      theme: "light",
      icon: <Sun size={20} />
    },
    {
      theme: 'dark',
      icon: <Moon size={20}/>
      
    },
    {
      theme: "system",
      icon: <Laptop size={20}/>
      
    }
  ]
  return (
    <DropdownMenu >
      <DropdownMenuTrigger asChild>
        <Button className="cursor-pointer" variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {
          themes.map((themeObj) => {
            const { theme, icon } = themeObj;
            const translationKey = `mode.${theme}`; // Construct the translation key
            return (
              <DropdownMenuItem key= {translationKey} className="" onClick={() => setTheme(theme)}>
                <span className="capitalize flex gap-2" >
                {t(translationKey)}
                {icon}
                </span>
              </DropdownMenuItem>

            )
          })
        }

      </DropdownMenuContent>
    </DropdownMenu>
  )
}
