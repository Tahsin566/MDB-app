
import ArticleCard from "@/components/ArticleCard";
import Image from "next/image";
import Link from "next/link";
import { intro } from "@/data";
import Framer from "@/components/Framer";
import { db } from "@/db/drizzle";
import { blogs } from "@/db/schema";
import { getCurrentUser } from "@/actions/Auth";
import { auth } from "@clerk/nextjs/server";
import { getBlogs, getCategories, getFeaturedBlogs } from "@/actions/Blogs";
import Separator from "@/components/Separator";


export default async function Home() {



  const articles = await getBlogs() || []
  const featuredArticles = await getFeaturedBlogs()
  const categories  = await getCategories() as unknown as {id: string, name: string,catImage: string, slug: string}[]



  return (
    <Framer>

      <div className="min-h-[85vh] md:px-20 lg:px-20">

        <h1 className="text-center py-8 text-[40px] font-bold"><p className=" font-extrabold bg-clip-text text-transparent bg-linear-to-r from-indigo-500 to-indigo-800">Hi Bloggers, Welcome</p>Discover Stories and Innovative Ideas</h1>



        <div className="rounded-md min-h-112.5 shadow-md border border-neutral-900 bg-white/3 backdrop-blur-md overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-14 p-2 items-center">
          <div>
            <Image src={"https://i.ibb.co.com/tMRGK0Py/Gemini-Generated-Image-9vab0w9vab0w9vab.png"} alt="image" width={1000} height={1000} className="w-full h-90 object-cover rounded-2xl" />
          </div>
          <div className="gap-5 grid">
            <div className="font-bold text-[20px]">{intro.title}</div>
            <div className="line-clamp-5">{intro.content}</div>

            <Link href={{
              pathname: `/articles/${intro.id}`,
              query: { title: intro.title, description: intro.content, img: intro.image }
            }} className="cursor-pointer border text-center border-slate-800 w-30 px-2 py-1 rounded">Read More</Link>
          </div>
        </div>

        <h2 className="text-center py-8 text-[30px] font-semibold">Popular Categories</h2>


        <div className="flex flex-wrap gap-4">
          {categories.map((category) => (
            <div key={category.id} className="cursor-pointer mx-auto bg-slate-800 text-white p-3 w-38 md:w-40 lg:w-40  rounded-md text-center flex items-center gap-3">
              <Image src={category.catImage as string} alt={category.name as string} width={100} height={100} className="w-5 h-5 object-cover rounded-full" />
              <Link href={`/articles/category/${category.name.toString().toLowerCase()}`} className="cursor-pointer text-center">{category.name}</Link>
            </div>
          ))}
        </div>


        <div className="flex justify-between items-center gap-3 py-8">
          <h1 className="text-[30px] font-semibold">Featured Articles</h1>
          <Link href={`/articles/featured`} className="cursor-pointer bg-slate-800 text-white flex justify-center items-center gap-2 border border-slate-600 w-30 px-2 py-1 rounded">View All</Link>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {featuredArticles?.map((article) => (
            <ArticleCard key={article.id} id={article.id} title={article.title} img={article.image} description={article.content} />
          ))}
        </div>



        <div className="flex justify-between items-center gap-3 py-8">
          <h1 className="text-[30px] font-semibold">All Articles</h1>
          <Link href={`/articles`} className="cursor-pointer bg-slate-800 text-white flex justify-center items-center gap-2 border border-slate-600 w-30 px-2 py-1 rounded">View All</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} id={article.id} title={article.title} img={article.image} description={article.content} />
          ))}
        </div>
      </div>

      <Separator height="h-8" />

      <div className="flex flex-col items-center gap-3 py-8 border-t border-neutral-800 rounded-full">
          <h1 className="text-[30px] font-bold">Subscribe To Our Newsletter</h1>
          <button className="cursor-pointer bg-slate-800 text-white flex justify-center items-center gap-2 border border-slate-600 w-30 px-2 py-1 rounded">Subscribe</button>
      </div>

    </Framer>
  );
}
