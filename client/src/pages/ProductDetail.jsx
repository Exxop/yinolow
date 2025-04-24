import React, { useState } from 'react'
// import useFetchHook from '../lib/helpers/useFetchHook';
import { useParams } from 'react-router-dom';
import { products } from '../assets';
import ImageBox from '../componenets/designLayouts/ImageBox';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode} from 'swiper/modules';

import 'swiper/css';
import CustomButton from '../componenets/designLayouts/CustomButton';

const ProductDetail = ({}) => {
    const { id }= useParams();
    const product = products.find((p) => p.id === parseInt(id));
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState(null);

    // const { data, loading, error } = useFetchHook(`https://api.escuelajs.co/api/v1/products/${id}`)
  return (
   <div className=' realtive min-h-screen'>
    <Swiper
    grabCursor={true}
    freeMode={true}
    modules={[FreeMode]}
    slidesPerView="auto"
    className="w-full"
    >

      {product.images.map((image, index) => (
        <SwiperSlide key={index} className='!w-[500px] active:cursor-grabbing'>
          <ImageBox imgSrc={image} className='object-cover h-full w-[500px]'/>

        </SwiperSlide>
      ))}
    </Swiper>
     
    <div className='absolute inset-0 bg-white h-[530px] w-[320px] z-1 transform translate-x-[720px] translate-y-[90px] rounded-md p-5'>
      <h1 className='text-[14px] font-sync font-bold tracking-tighter text-black uppercase'>{product.name}</h1>
      <div className='flex justify-between items-center text-center'>
        <p className='text-[11px] font-inter text-black leading-5 tracking-normal md:text-[11px] font-extrabold'><span className='font-extrabold'>{selectedColor}</span></p>
        <div className='flex items-center flex-wrap'>
          <span className='text-[11px] font-inter text-black leading-5 tracking-normal md:text-[11px] font-extrabold'>₵{product.price}</span>
        </div>
      </div>
      <p className='font-inter font-black text-[10px] opacity-75 tracking-normal leading-5 capitalize border-b-[0.1px] border-gray-300 pb-1'>Women's Double layered Shirt</p>
      <div className='colors mt-2'>
        <div className='flex justify-between'>
          <p className='text-[10px] text-black font-inter font-medium tracking-normal leading-4'><span>{product.colors.length} Colors</span></p>
          <p className='text-[10px] text-black font-inter font-medium tracking-normal leading-4'><span>{selectedColor}</span></p>
        </div>

        <div className='colorSecletion flex justify-items-start mt-2 mb-3 gap-2'>
          {product?.colors.map((color) => (
            <button
            key={color}
            onClick={() => setSelectedColor(color)}
            className={`cursor-pointer w-6 h-6 rounded-full border-2 ${selectedColor === color ? `ring-0.2 ring-${selectedColor}` : `border-${color}-300`} bg-${color}-500`}
            ></button>
          ))}
        </div>
      </div>
      <div className='sizeSelection'>
        {product.size.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`w-9 h-9 text-[11px] text-black font-inter font-semibold  hover:bg-[rgba(13,13,13,0.2)] text-opacity-[80] rounded-[5px] focus:outline-none cursor-pointer uppercase mr-1 mb-2 transition-colors duration-10
              ${ selectedSize === size 
                ? 'bg-black text-white' 
                : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.2)] text-opacity-80'
              }
             `}
            
          >
            {size}
          </button>
        ))}
      </div>
      <CustomButton 
        text={`${selectedSize ? `Add ${selectedSize} To Bag` : 'Select Size'}`}  
        bgColor='bg-black' 
        textColor='text-white' 
        padding='px-6' 
        textSize='text-[13px]'
      />

    </div>
   </div>
  )
}

export default ProductDetail;