import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa6';
import ImageBox from './designLayouts/ImageBox';


const NewProductCard = ({ product, index }) => {
    const [isHovering, setIsHovering] = useState(false);

  return (
    <div key={index} className='w-[190px] md:w-[251px] sm:w-[224px] mx-5'
    onMouseEnter={() => setIsHovering(true)}
    onMouseLeave={() => setIsHovering(false)}
    >
        <div className='mb-1 relative w-full'>
            <ImageBox
            imgSrc={isHovering && product.img.length > 1 ? product?.img[1] : product.img[0]}
            className='image-box h-[315px] object-fit relative object-cover object-fit w-full border-1 border-gray-300 rounded-[10px] cursor-pointer'
            />
            <p className='absolute top-3 left-3 text-[10px] text-black font-inter font-semibold bg-gray-50 border-1 border-gray-300 py-0.4 px-1.5 cursor-pointer rounded-sm opacity-60 z-10'>NEW</p>
            <p className='absolute bottom-5 right-5 text-[18px] opacity-60 cursor-pointer'>
            <FaPlus />
            </p>
        </div>
        <div>
            <h3 className='text-[12px] font-inter font-semibold opacity-90'>{product.name}</h3>
            <div className='flex relative items-center text-[10px] font-inter font-bold gap-1 opacity-80'>
            <p className='text-[10px] font-inter font-bold'>{product?.colors[0]}</p>
            <span className='absolute bottom-[-1px] left-6 text-[18px] mx-1 font-bold'>.</span>
            <p className='ml-1'>4</p>
            <p className='text-[10px] font-inter font-bold'>Colors</p>
            </div>
            <p className='text-[10px] sm:text-[11px] text-black font-inter font-extrabold'>₵{product.price}</p>
        </div>
    </div>
  )
}

export default NewProductCard;