
import { intro } from '@/data'
import Image from 'next/image'
import Link from 'next/link'
import { title } from 'process'
import React from 'react'

const ArticleCard = (props: {id:string, title: string, description: string, img: string}) => {

  const index = 1

  return (
    <Link href={{
        pathname: `/articles/${props.id}`
    }} className='flex gap-4 text-left p-4 rounded-md bg-white/5 cursor-pointer'>
        <div className='grid gap-5 items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-2'>
          {<img src={props.img ? props.img : intro.image} alt={props.title} width={100} height={100} className='h-30 w-full object-cover rounded-md'/>}

          <div className='grid'>
            <h3 className='font-semibold block text-lg py-2'>{props.title}</h3>
            <p className=' line-clamp-3 self-end'>{props.description}</p>
          </div>
        </div>
    </Link>

  )
}

export default ArticleCard