import React from 'react'
import { middleBanner0 } from '../assets'
import ImageBox from './designLayouts/ImageBox'
import CustomButton from './designLayouts/CustomButton'

// className='absolute inset-0 flex flex-col justify-center items-center text-center'
const MiddleBanner = ({ image, className}) => {
  return (
    <div className='w-full h-auto mb-5 px-5'>
        <div className='relative w-full cursor-pointer group overflow-hidden'>
            <ImageBox 
                imgSrc={image}
                className='relative block w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 origin-center cursor-pointer'
            />
             {/* <div className='h-full items-center absolute inset-0 left-8 transform  pointer-events-none'></div> */}
             <div className={`${className}`}>
                <h3 className='text-white font-sync text-[30px] font-bold mb-1'>BEST SELLERS</h3>
                {/* collections MEN AND WOMEN q */}
                <div className='space-x-4'>
                    <CustomButton text='Shop Women' padding='px-9'/>
                    <CustomButton  text='Shop Men' padding='px-9'/>
                </div>
             </div>

        </div>
    </div>
  )
}

export default MiddleBanner;