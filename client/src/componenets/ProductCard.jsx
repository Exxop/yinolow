import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa6';
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";

import ImageBox from './designLayouts/ImageBox';


const NewProductCard = ({ product, index }) => {
    const [isHovering, setIsHovering] = useState(false);

    // Function to prevent default drag behavior
    const handleDragStart = (e) => {
      e.preventDefault();  // Prevents the default drag behavior
    };

  return (
    <div key={index} className='w-[190px] md:w-[251px] sm:w-[224px] px-5 mb-5'>

        <div className='mb-1 relative w-full'
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
            <ImageBox
              imgSrc={isHovering && product.img.length > 1 ? product?.img[1] : product.img[0]}
              className='image-box h-[315px] object-fit relative object-cover w-full border-1 border-gray-300 rounded-[10px] cursor-pointer no-drag'
              // draggable="true"  // Makes the image draggable
              onDragStart={handleDragStart} 
            />
            <p className='absolute top-3 left-3 text-[10px] text-black font-inter font-semibold bg-gray-50 border-1 border-gray-300 py-0.4 px-1.5 cursor-pointer rounded-sm opacity-60 z-10'>NEW</p>
            <p className='lg:hidden absolute bottom-5 right-5 text-[18px] opacity-60 cursor-pointer'><FaPlus /></p>
            
            <div className='absolute bottom-12 w-full'>
                <div className='flex justify-between w-full h-6 transform translate-y-34'>
                  <p className={`w-8 h-8 text-black text-center items-center justify-center border-1 border-gray-200 rounded-full bg-stone-50 flex ml-3 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}><FaAngleLeft /></p>                  
                  <p className={`w-8 h-8 text-black text-center items-center justify-center border-1 border-gray-200 rounded-full bg-stone-50 flex mr-3 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}><FaAngleRight /></p>                  
                </div>

                  {/* Appear --translate-y-9 */}
                <div className="w-57 z-1 h-auto p-2 inline-block items-center text-center space-x-1">
                  <div className='p-2 flex justify-between items-center text-center border-b-1 leading-5 border-1 border-gray-200 bg-stone-50 rounded-[10px] mx-3 transform translate-y-3'>
                    <span className='capitalize text-[9px] text-black font-sync font-semibold mb-1'>QUICK ADD</span>
                    <p className='mb-1 text-[10px] text-black font-bold p-1 rounded-[3px] hover:bg-[rgba(13,13,13,0.5)]'><FaPlus /></p>
                  </div>

                    {['SM', 'M', 'L', 'XL','XS','XXS','XXL'].map((size) => (
                      <button
                        key={size}
                        className="hidden w-8 h-8 text-black font-inter font-semibold text-[10px] hover:bg-[rgba(13,13,13,0.2)] text-opacity-[80] m-1 rounded-lg focus:outline-none cursor-pointer"
                        onClick={() => addToCart(size)} // Call a function when clicked
                      >
                        {size}
                      </button>
                    ))}
                </div>
              </div>
            </div>

        <div>
            <h3 className='text-[12px] font-inter font-semibold opacity-90'>{product.name}</h3>
            <div className='flex relative items-center text-[10px] font-inter font-bold gap-1 opacity-80'>
            <p className='text-[10px] font-inter font-bold'>{product?.colors[0]}</p>
            <span className='absolute bottom-[-1px] left-4 text-[18px] mx-1 font-bold'>.</span>
            <p className='ml-2'>4</p>
            <p className='text-[10px] font-inter font-bold'>Colors</p>
            </div>
            <p className='text-[10px] sm:text-[11px] text-black font-inter font-extrabold'>₵{product.price}</p>
        </div>
    </div>
  )
}

export default NewProductCard;