"use client"

import { ArrowBigDownIcon, ArrowDownNarrowWide, ArrowDownToLine, ChevronDown, ChevronUp } from 'lucide-react'
import React, { useEffect } from 'react'

const CustomSelect = ({ categories, setFormData, category }: { categories: { name: string, image: string }[], setFormData: React.Dispatch<React.SetStateAction<{ title: string, category: string }>>, category: string }) => {

    const [isOpen, setIsOpen] = React.useState(false)
    const [value, setValue] = React.useState('')

    useEffect(() => {
        console.log(value)
    }, [value])

    return (
        // <select name='category' onChange={(e) => setFormData({ ...formData, category: e.target.value })} className='block border bg-black text-white rounded-xl p-3 border-[rgba(255,255,255,0.2)] outline-none'>
        //     <option value="">Select Category</option>
        //     {
        //         categories.map((item, index) => (<option className='text-white bg-black' key={index} value={item.name}>{item.name}</option>))
        //     }
        // </select>
        <>
            <div className='w-full border border-slate-700 p-3 rounded-md'>
                <div className='flex justify-between'>
                <div>
                {value ? value : 'Select Category'}
                </div>
                {isOpen ? <ChevronUp className='cursor-pointer' onClick={() => setIsOpen(!isOpen)} /> : <ChevronDown className='cursor-pointer' onClick={() => setIsOpen(!isOpen)} />}
                </div>
            </div>
            {isOpen && <div className='grid grid-cols-1 border h-50 overflow-y-auto border-slate-500 p-2 rounded-md gap-2'>
                {
                    categories.map((item)=>(
                        <button onClick={()=>setValue(item.name)} className='block border p-2 rounded-md border-neutral-700 w-full text-start'>{item.name}</button>
                    ))
                }
            </div>}
        </>
    )
}

export default CustomSelect