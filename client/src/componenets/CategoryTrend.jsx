import React from 'react'
import ImageBox from './designLayouts/ImageBox';
import { category, products } from "../assets/index"



const CategoryTrend = () => {
  return (
    <div className='w-full h-[600px] mx-3'>
        {products?.map((item, index) => {
            <div key={index}>
                <ImageBox 
                    imgSrc={item.img[0]}
                    className='w-[400px] h-[503px] object-fit relative object-cover'
                />
            </div>
        })}
    </div>
  )
}

export default CategoryTrend;