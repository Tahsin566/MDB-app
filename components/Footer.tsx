import React from 'react'

const Footer = () => {
  return (
    <div className='flex justify-between items-center p-4 mt-2 gap-8 border-t border-slate-400'>
        <div className='font-bold text-2xl bg-clip-text text-transparent bg-linear-to-r from-indigo-500 to-indigo-700'>
            MDB
        </div>
        <div>
            <p>Copyright &copy; 2023 MDM. All rights reserved.</p>
        </div>
    </div>
  )
}

export default Footer