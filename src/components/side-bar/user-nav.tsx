import { logOut } from "@/app/features/auth/authSlice";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    // DropdownMenuShortcut,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";

import { useTranslation } from "react-i18next";
import { useAppDispatch } from "@/app/hooks";
import { apiSlice } from "@/app/api/apiSlice";

export function UserNav() {
    const dispatch = useAppDispatch()
    const { t } = useTranslation()
    const signOut = () => {
        dispatch(logOut())
        dispatch(apiSlice.util.resetApiState());
    }
    
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="ms-7 relative h-10 w-10 rounded-full">
                    <Avatar className="h-9 w-9 ">
                        <AvatarImage src="https://i.redd.it/meula3lmfce81.jpg" alt="@shadcn" />
                        <AvatarFallback>SC</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">Guts</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            Guts100@gmail.com
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem className="capitalize" >
                        {t('profile.profile')}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="capitalize">
                        {t('profile.updates')}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="capitalize">
                        {t('profile.suggestions')}
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()} >
                {t('profile.logout')}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
