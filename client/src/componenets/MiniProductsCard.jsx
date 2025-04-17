import React, { useState } from 'react'
import ImageBox from './designLayouts/ImageBox';
import { FaPlus } from 'react-icons/fa6';


const MiniProductsCard = ({ product, index }) => {
    const [isHovering, setIsHovering] = useState(false);

    // Function to prevent default drag behavior
    const handleDragStart = (e) => {
        e.preventDefault();  
    };
  
  return (

    <div key={index} 
    className='w-[125px] h-[185px] m:w-[101px] m:h-[130px] sm:w-[133px] sm:h-[160px] md:h-[163px]
        lg:w-[152px] lg:h-[187px] touch-pan-y'
    >
        <div className='relative'
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            <ImageBox
            imgSrc={isHovering && product.img.length > 1 ? product?.img[1] : product.img[0]}
            className='image-box h-full w-full object-fit relative object-cover border-1 border-gray-300 rounded-[10px] m:rounded-[8px] cursor-pointer no-drag'
            onDragStart={handleDragStart} 
            />
            <p className='absolute bottom-3 right-2.5 text-[12px] opacity-60 cursor-pointer'><FaPlus /></p>
        </div>
    </div>
   
  )
}

export default MiniProductsCard;