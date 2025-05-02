import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa6';
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";

import ImageBox from './designLayouts/ImageBox';
import { Link } from 'react-router-dom';


const NewProductCard = ({ product, index, wrapperClass='', onOpen }) => {
    const [isHovering, setIsHovering] = useState(false);
    const [hoverDressSizes, setHoverDressSizes] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [clickPlusIcon, setClickPlusIcon] = useState(null);
    const [hoverPreviewIndex, setHoverPreviewIndex] = useState(null);

    // Function to prevent default drag behavior
    const handleDragStart = (e) => {
      e.preventDefault();  
    };

    // Determine which image to show:
    const getImageToShow = () => {
      if (isHovering && product.images.length > 1) {
        const nextIndex = (currentImageIndex + 1) % product.images.length;
        return product.images[nextIndex];
      }
      return product.images[currentImageIndex];
    };

    //Determine next and previous image using righ/left arrows
    const showNextImage = () => {
      setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    }

    const showPreviousImage = () => {
      setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
    }

  return (
    <div key={index} className={`mb-5 ${wrapperClass}`}>
    <div className={`group mb-1 relative overflow-hidden w-full aspect-[3/4] ${wrapperClass}`}

      onMouseEnter={() => setIsHovering(true)} 
      onMouseLeave={() => setIsHovering(false)}>
          <Link to={`/products/${product.id}/${product.slug}`}>
            <ImageBox
              imgSrc={getImageToShow()}
              // imgSrc={
              //   isHovering && hoverPreviewIndex !== null
              //   ? product.images[hoverPreviewIndex]
              //   : product.images[currentImageIndex]
              // }
              className='image-box h-full relative object-cover w-full border-1 border-gray-300 rounded-[10px] cursor-pointer no-drag '
              // draggable="true"  // Makes the image draggable
              onDragStart={handleDragStart} 
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            />
          </Link>
          <p className='absolute top-3 left-3 text-[10px] text-black font-inter font-semibold bg-gray-50 border-1 border-gray-300 py-0.4 px-1.5 rounded-sm opacity-60 z-10'>NEW</p>
          {/* <p className='lg:hidden absolute bottom-5 right-5 text-[13px] opacity-60 cursor-pointer'
          
          ><FaPlus /></p> */}
          <button
            onClick={onOpen}
            className='lg:hidden absolute bottom-5 right-5 text-[13px] opacity-60 cursor-pointer'
          >
            <FaPlus />
          </button>

          <div className='next-picture absolute bottom-11.5 flex justify-between w-full h-6'>
            <p 
            onClick={(e) => {
              e.stopPropagation(); // prevent bubbling to parent
              e.preventDefault()
              showPreviousImage();
            }}
            className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex ml-4 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
              <FaAngleLeft /></p>                  
            <p 
            onClick={(e) => {
              e.stopPropagation(); // prevent bubbling to parent
              e.preventDefault()
              showNextImage();
            }}
            
            className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex mr-4 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}><FaAngleRight /></p> 
          </div>
     
          <div className={`
              absolute bottom-[0px] 
              w-[calc(100%-30px)] mx-[15px]
              transition-transform duration-300 ease-in-out
               ${hoverDressSizes
                  ? 'translate-y-[-13px]' // fully shown, with 3px gap
                  : isHovering
                  ? 'translate-y-[calc(100%-34px)]' // show 8px slice of the top of the child div
                  : 'translate-y-full' // fully hidden
                }
            `}
            >
              <div className={`hidden w-full z-1 lg:inline-block items-center text-center space-x-1 bg-white rounded-[10px] transform transition-all duration-500 ease-in-out border-1 border-gray-300 px-2 cursor-pointer`}
                onMouseEnter={() => setHoverDressSizes(true)} 
                onMouseLeave={() => setHoverDressSizes(false)}
            >

                <div className='border-b-1 border-gray-300 pt-2 flex justify-between items-center text-center leading-5'>
                  <span className='capitalize text-[9px] text-black font-sync font-semibold mb-1'>QUICK ADD</span>
                  <p className='mb-1 text-[10px] text-black font-bold p-1 rounded-[0px] hover:bg-[rgba(13,13,13,0.5)]'><FaPlus /></p>
                </div>

                  {['SM', 'M', 'L', 'XL','XS','XXS','XXL'].map((size) => (
                    <button
                      key={size}
                      className={`w-9 h-9 text-black font-inter font-semibold text-[9px] hover:bg-[rgba(13,13,13,0.2)] text-opacity-[80] m-1 rounded-sm focus:outline-none cursor-pointer ${hoverDressSizes ? 'inline-block opacity-100' : ''}`}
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
          <h3 className='text-[12px] md:text-[13.4px] text-black font-inter font-bold capitalize'>Amplify Contour Short 5"</h3>
          <div className="color-selection flex flex-wrap items-center text-[10px] font-inter font-bold gap-x-1 gap-y-1 leading-none opacity-70">
            <p>{product.color}</p>

            <span className="text-[18px] font-bold">·</span>

            <p>{product.colors.length}</p>
            <p>Colors</p>
          </div>

          <p className='text-[10px] sm:text-[10px]  opacity-100 tracking-wide font-inter font-bold'>₵{product.price}</p>
      </div>
    </div>
  )
}

export default NewProductCard;