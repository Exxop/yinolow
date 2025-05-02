import React from 'react'
// import { products } from "../assets"
import NewProductCard from './NewProductCard'

const RecommendedProducts = ({ products }) => {
  return (
    <div className='
        grid
        gap-x-5
        lg:gap-y-5
        px-4
        max-w-[1440px] 
        grid-cols-2 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-5
        '>
        {products?.map((product, index) => (
        <NewProductCard 
            key={index} 
            product={product} 
            index={index}
            wrapperClass='
            w-full 
            aspect-[4/5]
            '
        />
        ))}
    </div>

  );
};

export default RecommendedProducts