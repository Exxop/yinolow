import React, { useState } from 'react'
import ImageBox from './designLayouts/ImageBox';
import { FaPlus } from 'react-icons/fa6';
import { Skeleton } from '@mui/material';
import { Link } from 'react-router-dom';


const MiniProductsCard = ({ product, index, isLoading=false, onOpen }) => {
    const [isHovering, setIsHovering] = useState(false);

    // Function to prevent default drag behavior
    const handleDragStart = (e) => {
        e.preventDefault();  
    };
  
  return (

    <div key={index} 
        className='
        w-[60px] h-[80px]
        m:w-[65px] m:h-[80px] 
        ms:w-[92px] ms:h-[120px]
        msl:w-[100px] msl:h-[135px]
        ml:w-[125px] ml:h-[160px]
        sm:w-[135px] sm:h-[170px] 
        md:w-[149px] md:h-[188px]
        lg:w-[152px] lg:h-[190px] 
        touch-pan-y
        '
    // className="w-full aspect-[4/5] max-w-[152px] touch-pan-y"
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
                        className='image-box h-full w-full relative object-cover border-1 border-gray-300 rounded-[10px] m:rounded-[8px] no-drag'
                        onDragStart={handleDragStart} 
                    />
                </Link>
                <button
                    // onClick={onOpen}
                     onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        onOpen(product); // <-- this is what updates the modal

                    }}
                    className='absolute 
                    bottom-0 right-0 
                    ml:bottom-0.5 ml:right-0.5 
                    text-[12px] p-3 
                    opacity-60 cursor-pointer'
                    aria-label="Open product details"
                >
                    <FaPlus />
                </button>
            </>
        )}
           
        </div>
    </div>
   
  )
}

export default MiniProductsCard;