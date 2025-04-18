import React from 'react'
import ImageBox from './designLayouts/ImageBox'
import CustomButton from './designLayouts/CustomButton'
import { FirstBanner } from '../assets'


const Hero = () => {
  return (
    <>
    <div className='w-full h-148 mb-5 sm:h-130 bg-white top-0 z-1 relative'>
        {/* Home Banne  */}
        <div className='banner-container absolute h-full inset-0 w-full bg-center z-1'>
          <ImageBox className='bg-center object-cover h-148 sm:h-130 sm:scale-100 lg:scale-100' imgSrc={FirstBanner} />
        </div>

       

        <div className='absolute flex flex-col gap-1 px-5 inset-0 h-80 bottom-0 left-0 mt-20 z-10 translate-y-[97%] lg:translate-y-[10%] sm:items-center lg:items-start lg:justify-center lg:text-center'>
          <h3 className='max-w-full text-white text-[20px] sm:text-[27px] md:text-[30px] font-semibold font-w-500 line-clamp-3 leading-[100%] font-sync uppercase text-center'>
            <p>Grace in Motion</p>
          </h3>
          <div className='mb-2 text-[12.3px] sm:text-[13px] md:text-[16px] text-center text-white leading-tight font-semibold sm:whitespace-nowrap'>
            <p className='leading-tight sm:leading-7 font-inter'>Sculpt your strength with every stretch, pose, and movement</p>
          </div>
          <CustomButton
            text="Shop Women"
            padding='px-9'
           />
           
        </div>
      </div>
    
    
    </>
  )
}

export default Hero