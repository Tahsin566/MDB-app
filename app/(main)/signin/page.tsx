"use client"

import Link from 'next/link'
import React from 'react'
import {motion} from 'framer-motion'


const page = () => {

    const onsubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const data = new FormData(e.target as HTMLFormElement)

        console.log(data.get("email"), data.get("password"))
    }

  return (

    <motion.div initial={{opacity:0,y:15}} transition={{duration:0.5}} animate={{opacity:1,y:0}} className='min-h-[90vh] flex flex-wrap justify-center items-center z-10'>
        <div className='w-125 min-h-100 rounded-md border border-slate-600 bg-white/3 backdrop-blur-md p-4'>

        <h1 className='text-center py-10 text-2xl font-semibold'>Sign In</h1>


        <div className='grid gap-8'>

        <div className='w-full'>
            <input className='w-full border border-slate-600 p-3 rounded-md' type="text" placeholder='Enter Your Email' name="" id="" />
        </div>
        

        <div className='w-full'>
            <input className='w-full border border-slate-600 p-3 rounded-md' type="password" placeholder='Enter Your Password' name="" id="" />
        </div>

        

        <div className=' flex justify-center'>
            <button onClick={(e) => onsubmit(e)} className='md:w-80 lg:w-80 w-50 bg-indigo-800 cursor-pointer  border border-slate-600 p-3 rounded-md '>Sign In</button>
        </div>
        </div>

        <span className='text-center block mt-4'>Dont have an account? <Link href="/signup">Sign Up</Link></span>

        </div>
    </motion.div>
  )
}

export default page