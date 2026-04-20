"use client"

import { FeatureBlog } from '@/actions/Blogs'
import React, { useEffect } from 'react'

const ButtonforFeatured = ({id,isFeatured:feature_status}: {id: string,isFeatured: boolean}) => {

    const [isFeatured, setIsFeatured] = React.useState(false);
    const [loading,setLoading] = React.useState(true)

    useEffect(() => {
        const checkIsFeatured = async () => {
          try {
            setIsFeatured(feature_status || false);
          } catch (error) {
            setIsFeatured(false);
          }
          finally {
            setLoading(false)
          }
        };
        checkIsFeatured();
    }, [id]);
    
    const handleAddToFeatured = async (id: string) => {


        try {
            await FeatureBlog(id,feature_status)
            setIsFeatured(!isFeatured)
        } catch (error) {
            console.log(error)
            setIsFeatured(false)
        }
        
    };

    

  return (
    <button onClick={() => handleAddToFeatured(id)} className='bg-linear-to-r from-indigo-500 to-indigo-700 text-white px-4 py-2 rounded-md hover:scale-105 transition-all duration-300'>
      {loading ? (<><div>loading...</div></>)
      :
      ( isFeatured ? <>Featured</> : (<>Add to Featured</>))}</button>
  )
}

export default ButtonforFeatured