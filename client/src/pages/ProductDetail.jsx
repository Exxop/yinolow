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
  const allSizes = ['XXS', 'XS', 'S', 'M', 'L','XL','XXL'];

    const { id }= useParams();
    const product = products.find((p) => p.id === parseInt(id));
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState(null);

    // const { data, loading, error } = useFetchHook(`https://api.escuelajs.co/api/v1/products/${id}`)
  return (
   <div className='realtive min-h-screen'>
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
    <div className="detailInfo lg:absolute flex gap-6 justify-between lg:block top-[14.5%] right-[2.5%] w-full lg:w-[320px] bg-white z-2 lg:rounded-[10px] lg:border border-gray-300 lg:p-4 p-5 shadow-lg">

      <div className='small-screen flex-1'>
        <h1 className='text-[14px] font-sync font-extrabold leading-5 text-black uppercase'>{product.name}</h1>
        <div className='flex justify-between items-center text-center mt-1 lg:mt-0.5'>
          <p className='lg:text-[11px] font-inter text-black leading-5 tracking-normal text-[13px] font-extrabold'><span className='font-extrabold'>{selectedColor}</span></p>
          <div className='flex items-center flex-wrap'>
            <span className='lg:text-[11px] font-inter text-black leading-5 tracking-normal text-[15px] font-extrabold'>₵{product.price}</span>
          </div>
        </div>
        <p className='font-inter text-black text-[12px] lg:text-[10px] opacity-80 tracking-normal leading-5 capitalize lg:border-b-[0.1px] border-gray-300 mt-1 lg:mt-0 pb-1'>Women's Double layered Shirt</p>
      </div>
     
      <div className='small-screen-part2 flex-1'>
        <div className='colors mt-2'>
          <div className='flex justify-between'>
            <p className='text-[12px] lg:text-[10px] text-black font-inter font-bold tracking-normal leading-5'><span>{product.colors.length} Colors</span></p>
            <p className='text-[13px] lg:text-[10px] text-black font-bold font-inter  tracking-normal leading-5 opacity-80 capitalize'><span>{selectedColor}</span></p>
          </div>

          <div className='colorSecletion flex justify-items-start mt-4 mb-4 gap-2 '>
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
          <div className='mb-3.5 lg:mb-2'>
            <p className='text-[11.5px] lg:text-[10px] font-inter font-bold tracking-wide text-black'><span>Size Guide</span></p>
          </div>
          {allSizes.map((size) => {
            const isAvailable = product.size.includes(size);
            const isSelected = selectedSize === size;

            return (
              <button
                key={size}
                onClick={() => isAvailable && setSelectedSize(size)}
                disabled={!isAvailable}
                className={`w-12 h-12
                  lg:w-9 lg:h-9 text-[12.5px] lg:text-[10px] font-inter font-semibold  uppercase 
                  ml-1.5 lg:ml-0 mr-3.5 lg:mr-1 mb-2.5 rounded-[5px] transition-colors duration-100 cursor-pointer
                  ${isAvailable 
                    ? isSelected 
                      ? 'bg-black text-white' 
                      : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] text-opacity-80' 
                    : 'text-gray-400 hover:bg-[rgba(13,13,13,0.1)] line-through '}
                `}
              >
                {size}
              </button>
            );
          })}
        </div>

        {/* For large screens: keep original placement */}
        <div className='hidden customButton lg:block z-100'>
          <CustomButton 
            text={`${selectedSize ? `Add  ${selectedSize}  To Bag` : 'Select Size'}`}  
            bgColor='bg-black' 
            textColor='text-white' 
            padding='px-6' 
            textSize='text-[13px]'
            minWidth='min-w-[280px]'
            paddingY='py-[11.5px]'
          />
        </div>

        {/* For small screens: fixed at bottom center */}
        <div className="fixed bottom-7 left-1/2 transform -translate-x-1/2 w-full px-4 z-50 lg:hidden flex justify-center">
        <CustomButton 
          text={`${selectedSize ? `Add  ${selectedSize}  To Bag` : 'Select Size'}`}  
          bgColor='bg-black' 
          textColor='text-white' 
          padding='py-3' 
          textSize='text-[15px]'
          minWidth='min-w-[400px]'
          paddingY='py-5.5'
        />
      </div>
 
        <div className='materialWashingDirect mt-3 border-t-[0.1px] border-gray-300 pt-2'>
          <p className='text-[11px] font-inter text-black leading-5 tracking-normal md:text-[11px] font-extrabold mb-1'><span>Materials And Washing Directions</span></p>
          {product.material.map((material) => (
            <ul className='list-disc pl-4'>
              <li className='font-inter font-black text-[10px] opacity-80 tracking-normal leading-3.5'>{material}</li>
            </ul>
          ))}
        </div>
        <div className='description mt-3 border-t-[0.1px]  border-gray-300 pt-2'>
          <p className='text-[11px] font-inter text-black leading-5 tracking-normal md:text-[11px] font-extrabold '><span>Discription</span></p>
          <p className='font-inter font-black text-[10px] opacity-80 tracking-normal leading-3.5'>
            {product?.description}
          </p>
        </div>

      </div>

    </div>

   </div>
  )
}

export default ProductDetail;