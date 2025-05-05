import React, { useState } from 'react'
import ImageBox from './designLayouts/ImageBox';
import { FaPlus } from 'react-icons/fa6';
import { Skeleton } from '@mui/material';
import { Link } from 'react-router-dom';


const MiniProductsCard = ({ product, index, isLoading=false }) => {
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
        <div className='relative w-full h-full'
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
        >
            {isLoading || !product  
            ? 
            (
                <div className="w-full h-full" style={{ height: '100%', width: '100%' }}> 
                    <Skeleton 
                        variant="rectangular"
                        width="100%"
                        height="100%"
                        animation="wave"

                        sx={{
                            bgcolor: 'grey.400',
                            zIndex: 200,
                            borderRadius: '10px',
                        }}
                    />
                </div>
            ) : (
            <>
                <Link to={`/products/${product.id}/${product.slug}`}>
                    <ImageBox
                        imgSrc={isHovering && product.images.length > 1 ? product?.images[1] : product.images[0]}
                        className='image-box h-full w-full object-fit relative object-cover border-1 border-gray-300 rounded-[10px] m:rounded-[8px] no-drag'
                        onDragStart={handleDragStart} 
                    />
                </Link>
                <p className='absolute bottom-3 right-2.5 text-[12px] opacity-60 cursor-pointer'>
                    <FaPlus />
                </p>
            </>
        )}
           
        </div>
    </div>
   
  )
}

export default MiniProductsCard;