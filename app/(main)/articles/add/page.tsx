"use client"

import { contentCheckAI, getCategories, postBlogs, uploadBlogImage } from '@/actions/Blogs'
import FileUploadCustom from '@/components/Fileupload'
import Framer from '@/components/Framer'
import MarkdownEditor from '@/components/MarkdownEditor'
import { FileUpIcon } from 'lucide-react'
import React, { FormEvent, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import 'highlight.js/styles/github-dark.css';

const page = () => {

  const [isDragging, setIsDragging] = React.useState(false)
  const [file, setFile] = React.useState<File | null>(null)
  const [content, setContent] = React.useState('')
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isAiChecking, setIsAiChecking] = React.useState(false)
  const [categories, setCategories] = React.useState([])
  const [response, setResponse] = React.useState({ feedback: { improvements: '', quality: '', reason: '' }, score: 0 })

  const [formData, setFormData] = React.useState({
    title: "",
    category: "",
    categoryId: ""
  })

  const simulateFetch = async (value: string) => {
    // Wait for 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return value;
  };

  const handleToneCheck = async () => {

    if (!content) {
      return
    }

    setIsAiChecking(true)
    try {
      const data = await contentCheckAI(content)
      setResponse(data)
    } catch (error) {
      console.log(error)
    }
    finally {
      setIsAiChecking(false)
    }
  }


  const handleSubmit = async (e: FormEvent) => {

    e.preventDefault()

    setIsSubmitting(true)

    try {
      await postBlogs(formData, content, file as File)
    } catch (error) {
      console.log(error)
    }
    finally {
      setIsSubmitting(false)
    }

  }

  const handleFileUpload = async () => {

    try {
      await uploadBlogImage(file!)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    const getcategories = async () => {
      
      const data = await getCategories()
      setCategories(data)
    

    }

    getcategories()
  },[])



  return (
    <Framer>

      <div className='flex justify-center'>


        <div className='md:w-1/2 lg:w-1/2 grid grid-cols-1 gap-2'>
          <h1 className='text-center pb-5 text-3xl font-extrabold '>Submit Your Article</h1>
          <h1>Title</h1>
          <input className='block border rounded-xl p-3 border-[rgba(255,255,255,0.2)] outline-none' type="text" name="title" id="" placeholder='Title' onChange={(e) => setFormData({ ...formData, title: e.target.value })} />

          <h1>Category</h1>

          <select name='category' onChange={(e) => setFormData({ ...formData, category: e.target.value })} className='block bg-slate-950 bg-linear-to-b from-transparent to-cyan-900/5 border text-white rounded-xl p-3 border-[rgba(255,255,255,0.2)] outline-none'>
            <option value="">Select Category</option>
            {
              categories.map((item, index) => (<option className='text-white bg-black' key={index} value={JSON.stringify(item)}>{item.name}</option>))
            }
          </select>

          <FileUploadCustom states={{ file, setFile, isDragging, setIsDragging }} />
          <h1>Content</h1>
          <MarkdownEditor formData={{ content, setContent }} />

          {content && <button onClick={() => handleToneCheck()} className='w-50 mt-5 mx-auto border rounded-2xl cursor-pointer p-3 border-[rgba(255,255,255,0.2)] outline-none bg-slate-950'>{isAiChecking ? "Checking in progress" : "AI Feedback"}</button>}

          {response && content &&
            <div>

              <div className=''>
                <p>Score: {response.score}</p>
                <p>Quality : {response.feedback.quality}</p>
                <p className='prose'>Reason : <Markdown>{response.feedback.reason}</Markdown></p>
                <p className='prose'>Improvements that can be made : <Markdown>{response.feedback.improvements}</Markdown></p>
              </div>
            </div>}

          {/* <button className='w-50 mt-5 mx-auto border rounded-2xl cursor-pointer p-3 border-[rgba(255,255,255,0.2)] outline-none bg-slate-950' onClick={() => handleFileUpload()}>Upload</button> */}
          <button onClick={(e)=>handleSubmit(e)} className='w-50 mt-5 mx-auto border rounded-2xl cursor-pointer p-3 border-[rgba(255,255,255,0.2)] outline-none bg-slate-950'>{isSubmitting ? "Submitting" : "Submit"}</button>

        </div>
      </div>
    </Framer>
  )
}

export default page