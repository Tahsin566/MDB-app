import { Home, LayoutDashboard, MessagesSquare } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

const Sidebar = () => {


    const routes = [
        {
          label: "Dashboard",
          href: "/dashboard",
          icon: <LayoutDashboard />,
          color: "text-sky-500",
        },
        {
          label: "Conversation",
          href: "/conversation",
          icon: <MessagesSquare />,
          color: "text-violet-500",
        },
      ];

  return (
    <div className='w-fit h-fit grid gap-2 overflow-y-auto p-2'>
        {routes.map((route) => (
            <Link href={route.href} key={route.href} className='flex cursor-pointer items-center gap-2 border border-slate-600 p-3 rounded-md'>
                <div className=''>{route.icon}</div>
                <p className='text-sm font-light hidden md:flex lg:flex'>{route.label}</p>
            </Link>
        ))}
    </div>
  )
}

export default Sidebar