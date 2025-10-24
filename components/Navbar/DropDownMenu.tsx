import React from 'react'
import { TextAlignJustify, CircleUserRound } from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '../ui/button'
import UserIcon from './UserIcon'
import { link } from 'fs'
import Link from 'next/link'
import { links } from '@/utils/links'
import SignOutLink from './SignOutLink'
import { SignedIn, SignedOut, SignUpButton, SignInButton } from '@clerk/nextjs'



//const links:{href: string, label: string}[] can be used for mapping the links in the dropdown menu



const DropDownMenu = () => {
    return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant='outline'>
                        <TextAlignJustify />
                        <UserIcon />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <SignedOut>
                        <DropdownMenuItem>
                            <SignInButton mode='modal'>
                                <button>Sign In</button>
                            </SignInButton>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <SignUpButton mode='modal'>
                                <button>Sign Up</button>
                            </SignUpButton>
                        </DropdownMenuItem>
                    </SignedOut>
                    <SignedIn>
                        {
                            links.map((item, index) => {
                                return <DropdownMenuItem key={index}>
                                    <Link href={item.href}>{item.label}</Link>
                                </DropdownMenuItem>
                            })
                        }
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <SignOutLink />
                        </DropdownMenuItem>
                    </SignedIn>
                </DropdownMenuContent>
            </DropdownMenu>
    )
}

export default DropDownMenu