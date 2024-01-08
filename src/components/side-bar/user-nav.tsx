import { logOut, selectCurrentUser } from "@/app/features/auth/authSlice";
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

import { apiSlice } from "@/app/api/apiSlice";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import Profile from "@/routes/Profile";
import { useTranslation } from "react-i18next";

import { useState } from "react";
import { useGetCurrentUserQuery, useUpdateUserMutation } from "@/app/features/user/userApiSlice";

export function UserNav() {
    const dispatch = useAppDispatch()
    const { t } = useTranslation()
    // const user = useAppSelector(state => selectCurrentUser(state))

    const { isLoading: isCurrentUserLoading, data: currentUser } = useGetCurrentUserQuery("")


    const signOut = () => {
        dispatch(logOut())
        dispatch(apiSlice.util.resetApiState());
    }

    // const navData = [
    //     {
    //         label: t('profile.profile'),
    //         href: "/profile"
    //     },
    //     {
    //         label: t('profile.updates'),
    //         href: "/updates"
    //     },
    //     {
    //         label: t('profile.suggestions'),
    //         href: "/suggestions"
    //     },


    // ]
    const [showProfileDialoge, setShowProfileDialoge] = useState(false)
    const [editUser, { isLoading }] = useUpdateUserMutation()
    
    if (isCurrentUserLoading) {
        return 'LOADING...'
    }
    return (
        <>
            {/* {
                isCurrentUserLoading ? "loading" : JSON.stringify(currentUser)
            } */}
            <Profile
                showProfileDialoge={Number(showProfileDialoge) + Number(isLoading) == 2 || isLoading || showProfileDialoge}
                setShowProfileDialoge={setShowProfileDialoge}
                editUser={editUser}
                isLoading={isLoading}
            />
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="ms-7 relative h-10 w-10 rounded-full">
                        <Avatar className="h-9 w-9 ">
                            <AvatarImage src="https://i.reddd.it/meula3lmfce81.jpg" alt="@shadcn" />
                            <AvatarFallback>{currentUser.username.split(' ').map(word => word.charAt(0)).join('').slice(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>

                    <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                            <p className="text-sm font-medium leading-none">
                                {currentUser.username}
                            </p>
                            <p className="text-xs leading-none text-muted-foreground">
                                {currentUser.email}
                            </p>
                        </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem onClick={() => setShowProfileDialoge(true)}>
                            profile
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-500" onClick={() => signOut()} >
                        {t('userNav.logout')}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}
