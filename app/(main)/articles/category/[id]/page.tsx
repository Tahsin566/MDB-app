import { getAllBlogs, getBlogs, getBlogsByCategory } from '@/actions/Blogs'
import Link from 'next/link'
import React from 'react'

const page = async({params}: {params: {id:string}}) => {

  const { id } = await params

  const articles = await getBlogsByCategory(id as string)

  return (
    <div className='p-2 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4'>
      {
         articles?.length === 0 ? <p className='text-center py-8 text-2xl font-bold'>No articles found</p> : articles?.map((article)=>(
          
          <Link href={{pathname: `/articles/${article.id}`}} className='border grid border-neutral-700 rounded-lg p-2' key={article.id}>
            <img className='w-full h-60 rounded-lg' src={article.image ? article.image : ""} alt={article.title} />
            <h1 className='font-bold py-6 text-2xl'>{article.title}</h1>
            <p className='line-clamp-3 self-end'>{article.content}</p>
          </Link>

        ))
      }
    </div>
  )
}

export default page