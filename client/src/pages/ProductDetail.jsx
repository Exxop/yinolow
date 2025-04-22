import React from 'react'
import useFetchHook from '../lib/helpers/useFetchHook';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {
    const id = useParams().id;

    // const { data, loading, error } = useFetchHook(`https://api.escuelajs.co/api/v1/products/${id}`)
    // console.log(data)
  return (
    <div className='bg-sky-300 h-screen w-full'>
        {/* {loading ? (
            'loading'
        ) : (
        <>
        
        
        </>
        )} */}
        
    </div>
  )
}

export default ProductDetail;