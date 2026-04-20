
import React from 'react'
import Image from 'next/image'
import FramerWrapper from '@/components/Framer'
import Link from 'next/link'
import { getRelatedBlogsByCategory, getSingleBlog } from '@/actions/Blogs'

const page = async ( {params}: {params: {id: string}}) => {

  
  const {id} = await params
  const article = await getSingleBlog(id)

  const relatedArticles = await getRelatedBlogsByCategory(article?.categoryId as string,article?.id as string)

  


  return (
    <>
      <Link href={"/"} className='cursor-pointer md:absolute lg:absolute md:top-18 md:left-4 lg:top-18 lg:left-4 border border-slate-600 p-2 rounded' >Back to Home</Link>
      <FramerWrapper>

        <div className='text-white w-[90%] mx-auto'>

          <div className='h-10'></div>

          {article?.image && <img src={article.image ? article.image : ""} alt={article.title} className=' w-1/2 object-cover mx-auto rounded-md' />}

          <h1 className='text-3xl py-10 font-bold text-center'>{article?.title}</h1>

          <div className='w-1/2 mx-auto'>
          <p className=''>{article?.content}</p>
          <h1 className='py-8 font-bold text-2xl'>Explore relevant articles</h1>

          <div>
            {
              relatedArticles?.map((article) => {
                return (
                  <div key={article.id} className='flex items-center justify-between py-2 border-t border-slate-600'>
                    <div className='flex items-center gap-4'>
                      <img src={article.image ? article.image : ""} alt={article.title} className='w-10 h-8 object-stretch rounded-md' />
                      <div>
                        <p className='text-lg font-semibold'>{article.title}</p>
                        <p className='text-sm'>{article.category}</p>
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </div>

          </div>



        </div>
      </FramerWrapper>
    </>
  )
}

export default page