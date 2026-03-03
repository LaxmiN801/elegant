"use client";

import Link from 'next/link'
import Image from "next/image";
import React from 'react';
import {
    ClerkProvider,
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
} from '@clerk/nextjs'
import { Button } from './ui/button';
import { Authenticated, Unauthenticated } from 'convex/react';
import { useAuth } from "@clerk/nextjs";
import { BarLoader } from 'react-spinners';

function Header() {
    const { isSignedIn, userId } = useAuth();
console.log("Clerk:", isSignedIn, userId);
    return (
        <>
            <nav className="fixed top-0 left-0 right-0 bg-black backdrop-blur-xl z-20 border-b">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo.jpeg"
                            alt="Elegant logo"
                            width={500}
                            height={500}
                            className="w-full h-11"
                            priority
                        />
                    </Link>

                    <div className='flex items-center'>
                        <Authenticated>
                            <UserButton />

                        </Authenticated>
                        <Unauthenticated>
                            <SignInButton mode="modal">
                                <Button size="sm">Sign In</Button>
                            </SignInButton>
                        </Unauthenticated>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full">
                    <BarLoader width={"100%"} color="#3d3d3d"/>
                </div>


            </nav>
        </>
    )
}

export default Header
