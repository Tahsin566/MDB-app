
import { getAllBlogs, getApprovedBlogs, getBlogs, getFeaturedBlogs, getUnApprovedBlogs, getUnFeaturedBlogs } from '@/actions/Blogs'
import ApproveButton from '@/components/ApproveButton'
import ButtonforFeatured from '@/components/ButtonforFeatured'
import Select from '@/components/Select'
import Separator from '@/components/Separator'
import { date } from 'drizzle-orm/mysql-core'
import { PlusCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'


export type BlogType = {

    id: string;
    title: string;
    content: string;
    image: string;
    category: string;
    isFeatured: boolean;
    isApproved: boolean;
    authorId: string;
    date_blog_added: string;
}

const page = async ({searchParams}:{searchParams: {filter: string}}) => {

    

    const { filter } = await searchParams

    let articles: BlogType[] = []

    switch(filter) {
        case 'all':
            articles = await getAllBlogs() || []
            break;
        case 'approved':
            articles = await getApprovedBlogs() || []
            break;
        case 'unapproved':
            articles = await getUnApprovedBlogs() || []
            break;
        case 'featured':
            articles = await getFeaturedBlogs() || []
            break;
        case 'unfeatured':
            articles = await getUnFeaturedBlogs() || []
            break;
        default:
            articles = await getAllBlogs() || []
            break;
    }

    return (
        <div className='p-5 overflow-y-auto'>

            <h1 className='text-center font-extrabold py-6 text-2xl'>Manage articles through this portal</h1>

            <div className='flex justify-between flex-wrap'>

                <Link className='cursor-pointer text-nowrap text-black border flex gap-2 items-center bg-white border-slate-800 rounded w-fit h-fit p-2' href={'/articles/add'}><PlusCircle />Articles</Link>
                

                <Select articles={articles} arr={["All","Featured","Unfeatured","Approved","Unapproved"]} />

            </div>

            <Separator height={'h-5'} />

            <div className='grid grid-cols-1 justify-between md:grid-cols-2 lg:grid-cols-3 gap-2 overflow-y-auto h-[68vh]'>
                {
                    articles.length > 0 ? articles.map((article) => (
                        <div key={article.id} className=' p-2 border border-slate-700 rounded-lg h-fit'>
                            <div>
                                <div className='text-xs flex justify-end relative'><div className='w-fit absolute right-0 top-0 bg-slate-800 text-white rounded-md p-1'>{article.isFeatured ? 'Featured' : 'Not Featured'}</div></div>
                                <img src={article.image} alt="" className='w-full h-40 object-cover rounded-md' />
                            </div>
                            <p className='pb-2 font-bold'>{article.title}</p>
                            <p className='line-clamp-3'>{article.content}</p>
                            <Separator height={'h-4'} />
                            <div className='flex justify-between'>
                                <ButtonforFeatured id={article.id} isFeatured={article.isFeatured} />
                                <ApproveButton id={article.id} approve_status={article.isApproved} />
                            </div>
                        </div>
                    ))
                : <p className='text-start text-2xl font-bold'>No articles found</p>}
            </div>


        </div>
    )
}

export default page