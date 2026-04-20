"use client"

import { approvBlog } from '@/actions/Blogs';
import React, { useEffect } from 'react'

const ApproveButton = ({id,approve_status}: {id: string,approve_status: boolean}) => {

    const [isApproved, setIsApproved] = React.useState(false);

    const handleApprove = async (id: string) => {

        try {
            await approvBlog(id,isApproved)
            setIsApproved(!isApproved)
        } catch (error) {
            console.log(error)
            setIsApproved(false)
        }
    }

    useEffect(() => {
        const checkIsApproved = async () => {
          try {
            setIsApproved(approve_status || false);
          } catch (error) {
            setIsApproved(false);
          }
        };
        checkIsApproved();
    }, [id]);

  return (
    <button  onClick={() => handleApprove(id)} className='cursor-pointer border border-neutral-900 px-2 py-1 rounded'>{isApproved ? 'Approved' : 'Approve'}</button>

  )
}

export default ApproveButton