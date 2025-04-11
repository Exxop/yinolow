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

    // <div key={index} className='w-[150px] h-[185px]'>
        <div className='relative w-[150px] h-[190px]'
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            <ImageBox
            imgSrc={isHovering && product.img.length > 1 ? product?.img[1] : product.img[0]}
            className='image-box h-full w-full object-fit relative object-cover border-1 border-gray-300 rounded-[10px] cursor-pointer no-drag'
            // draggable="true"  // Makes the image draggable
            onDragStart={handleDragStart} 
            />
            <p className='absolute bottom-3 right-2.5 text-[12px] opacity-60 cursor-pointer'><FaPlus /></p>
        </div>
    // </div>
   
  )
}

export default MiniProductsCard;