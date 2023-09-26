/* eslint-disable no-alert, no-console */
import i18n from "i18next";
import { Globe2 } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface Language {
  label: string;
  dir: "ltr" | "rtl";
  active: boolean;
}

const lngs: Record<string, Language> = {
  en: { label: "English", dir: "ltr", active: true },
  ar: { label: "العربية", dir: "rtl", active: false },
  fr: { label: "Français", dir: "ltr", active: false },
};


function LanguageToggle({ className }: { className: string }) {
  const storedLanguage = localStorage.getItem("i18nextLng") || "en";
  const selected = Object.keys(lngs).find((lng) => storedLanguage.startsWith(lng)) || "en";
  const { t } = useTranslation();

  const [menuAnchor,] = React.useState(null);
  React.useEffect(() => {
    document.body.dir = lngs[selected].dir;
  }, [menuAnchor, selected]);

  return (
    <div className={cn(className)} >

      <DropdownMenu >
        <DropdownMenuTrigger asChild className="cursor-pointer"  >
          <Button style={{ paddingBlock: "19px" }} className="" variant="outline" size="sm">
            <span className="me-2" >{t('language')} </span><Globe2 />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">

          {Object.keys(lngs).map((lng) => (
            <DropdownMenuItem className="cursor-pointer" key={lng} onClick={() => {
              i18n.changeLanguage(lng)
            }}>
              {lngs[lng].label}
            </DropdownMenuItem>
          ))}



        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )


}

export default LanguageToggle
