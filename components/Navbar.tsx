

import { ClerkLoaded, ClerkLoading, RedirectToSignIn, Show, SignInButton, SignOutButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { BookOpen, DoorClosed, DoorClosedIcon, ExternalLinkIcon, FolderOpen, HelpCircleIcon, LogOut, LogOutIcon, LucideLogOut, PanelTopOpen, Plus, PlusCircle, SidebarOpen, User } from 'lucide-react'
import Link from 'next/link'
import MobileHam from './MobileHam'
import { auth } from '@clerk/nextjs/server'
import { getCurrentUser } from '@/actions/Auth'

const Navbar = async () => {


    const user = await getCurrentUser()
    console.log(user?.isAuthenticated)

    const role = user?.role || "user"


    return (
        <div className='flex justify-between items-center p-4 border-b border-slate-400 fixed w-full z-50 bg-slate-950'>


            <h3 className="text-2xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-indigo-500 to-indigo-700">MDB</h3>

            <div className='gap-4 md:flex lg:flex hidden'>
                <Link href={"/"} className='cursor-pointer border border-slate-800 px-2 py-1 rounded'>Home</Link>
                {role === "user" && <Link href={'/articles/add'} className='cursor-pointer border border-slate-800 px-2 py-1 flex gap-2 rounded items-center'>Articles</Link>}
                {role === "admin" && <Link href={'/dashboard?filter=all'} className='cursor-pointer border border-slate-800 px-2 py-1 flex gap-2 rounded items-center'>Admin Portal</Link>}
                <Link href={"/about"} className='cursor-pointer border border-slate-800 px-2 py-1 rounded'>About</Link>
                {/* {user && <button onClick={() => route.push("/contact")} className='cursor-pointer border border-slate-800 px-2 py-1 rounded'><User /></button>}
            {user?.userId && <UserButton />} */}
                {/* {user ? <button onClick={() => route.push("/profile")} className='cursor-pointer border border-slate-800 px-2 py-1 rounded'>Sign Out</button> : <button onClick={() => route.push("/signin")} className='cursor-pointer border border-slate-800 px-2 py-1 rounded'>Login</button>} */}

                <header className="hidden md:flex lg:flex items-center">

                    <Show when="signed-out">
                        <div className='cursor-pointer border border-slate-800 px-2 py-1 flex gap-2 rounded items-center'>
                            <SignInButton />
                        </div>
                    </Show>



                    {user?.isAuthenticated && <ClerkLoading>
                        <div className="w-7 h-7 rounded-full bg-slate-200 animate-pulse" />
                    </ClerkLoading>}
                    {user?.isAuthenticated && <ClerkLoaded>
                        <div className='h-7 w-7 rounded-full'>
                            <UserButton appearance={{ 
                                elements: {
                                    avatarBox: {
                                        width: "w-7",
                                        height: "h-7"
                                    }
                                }
                             }} />
                        </div>
                    </ClerkLoaded>}


                    {/* <Show when="signed-in">
                        <div className='w-3'></div>
                        <SignOutButton redirectUrl='/sign-in'>
                            <button className='flex gap-1 items-center'>
                                <LogOutIcon /><p>Logout</p>
                            </button>
                        </SignOutButton>
                    </Show> */}

                    {/* <Show when="signed-out">
                        <RedirectToSignIn />
                    </Show> */}

                </header>
            </div>

            <div className='flex md:hidden lg:hidden'>
                <MobileHam />

            </div>

        </div>
    )
}

export default Navbar