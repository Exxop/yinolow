import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa6';
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";

import ImageBox from './designLayouts/ImageBox';


const NewProductCard = ({ product, index, wrapperClass='' }) => {
    const [isHovering, setIsHovering] = useState(false);
    const [hoverDressSizes, setHoverDressSizes] = useState(false);

    // Function to prevent default drag behavior
    const handleDragStart = (e) => {
      e.preventDefault();  
    };

  return (
    <div key={index} className={`mb-5 ${wrapperClass}`}>
    {/* <div key={index} className='m:w-[190px] md:w-[245px] sm:w-[224px] mb-5'> */}

      {/* <div className={`group mb-1 
      relative overflow-hidden 
      m:w-[190px] m:h-[240px] 
      sm:w-[224px] sm:h-[280px] 
      md:w-[245px] md:h-[316px] 
      lg:h-[316px] lg:w-[248px]
      ${wrapperClass}`
    } */}

      {/* <div className={`group mb-1 
      relative overflow-hidden 
      w-full aspect-[3/4] max-w-[250px] mx-auto
      `} */}
    <div className={`group mb-1 relative overflow-hidden w-full aspect-[3/4] ${wrapperClass}`}

      onMouseEnter={() => setIsHovering(true)} 
      onMouseLeave={() => setIsHovering(false)}>
          <ImageBox
            imgSrc={isHovering && product.images.length > 1 ? product?.images[1] : product.images[0]}
            className='image-box h-full relative object-cover w-full border-1 border-gray-300 rounded-[10px] cursor-pointer no-drag'
            // draggable="true"  // Makes the image draggable
            onDragStart={handleDragStart} 
          />
          <p className='absolute top-3 left-3 text-[10px] text-black font-inter font-semibold bg-gray-50 border-1 border-gray-300 py-0.4 px-1.5 rounded-sm opacity-60 z-10'>NEW</p>
          <p className='lg:hidden absolute bottom-5 right-5 text-[13px] opacity-60 cursor-pointer'><FaPlus /></p>

          <div className='absolute bottom-10.5 flex justify-between w-full h-6'>
            <p className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-200 rounded-full bg-stone-50 lg:flex ml-3 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}><FaAngleLeft /></p>                  
            <p className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-200 rounded-full bg-stone-50 lg:flex mr-3 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}><FaAngleRight /></p> 
          </div>
          
          <div className={`hidden absolute lg:flex flex-col justify-center inset-0  w-full transform transition-all duration-500 ease-in-out
           ${
            hoverDressSizes
              ? 'translate-y-22'
              : isHovering
              ? 'translate-y-45'
              : 'translate-y-55'
            }
          
           `}

          
           >
              <div className={`w-57 z-1 h-auto lg:inline-block items-center text-center space-x-1 bg-stone-50 rounded-[10px] transform translate-x-3 transition-all duration-500 ease-in-out cursor-pointer`}
                onMouseEnter={() => setHoverDressSizes(true)} 
                onMouseLeave={() => setHoverDressSizes(false)}
            >

                <div className=' border-b-1 border-gray-200 pt-2 flex justify-between items-center text-center leading-5 px-3'>
                  <span className='capitalize text-[9px] text-black font-sync font-semibold mb-1'>QUICK ADD</span>
                  <p className='mb-1 text-[10px] text-black font-bold p-1 rounded-[3px] hover:bg-[rgba(13,13,13,0.5)]'><FaPlus /></p>
                </div>

                  {['SM', 'M', 'L', 'XL','XS','XXS','XXL'].map((size) => (
                    <button
                      key={size}
                      className={`w-8 h-8 text-black font-inter font-semibold text-[10px] hover:bg-[rgba(13,13,13,0.2)] text-opacity-[80] m-1 rounded-lg focus:outline-none cursor-pointer ${hoverDressSizes ? 'inline-block opacity-100' : ''}`}
                      // onClick={() => addToCart(size)} // Call a function when clicked
                    >
                      {size}
                    </button>
                  ))}
              </div>

          </div>
      </div>

      <div>
          <h3 className='text-[14px] font-inter font-semibold opacity-90'>{product.title}</h3>
          <div className='flex relative items-center text-[10px] font-inter font-bold gap-1 opacity-70'>
          {/* <p className='text-[10px] font-inter font-bold'>{product?.colors[0]}</p> */}
          <p className='text-[10px] font-inter font-bold'>Red</p>
          <span className='absolute bottom-[-1px] left-4.5 text-[18px] mx-1 font-bold'>.</span>
          <p className='ml-2'>4</p>
          <p className='text-[10px] font-inter font-bold'>Colors</p>
          </div>
          <p className='text-[10px] sm:text-[10px] text-black font-inter font-extrabold'>₵{product.price}</p>
      </div>
    </div>
  )
}

export default NewProductCard;