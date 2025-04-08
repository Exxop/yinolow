import React, { useState } from 'react';
import Image from './designLayouts/Image';
import CustomButton from './designLayouts/customButton'
import { logoBlack, logoWhite, FirstBanner} from '../assets';
import { IoBagOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";

// object-[center_60%]

const Navbar = () => {
  const [hovered, setHovered] = useState(false);


  return (
    <>
      <div className='relative w-full h-130 bg-white top-0 z-50 border-b-[1px] border-gray-200'>
        <div className='banner-container overflow-hidden relative bg-center'>
          <Image className='bg-center object-cover h-131 sm:scale-100 md:scale-158 md:object-bottom lg:scale-100' imgSrc={FirstBanner} />
        </div>

        <div className={`absolute inset-0 h-20 transition-colors duration-100 z-50 ${hovered ? 'bg-white' : 'bg-transparent'}`}
          onMouseOver={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className='h-10 w-full text-[11px] font-bold mx-5'>
            <p className={`pt-1.5 text-[10px] font-inter text-center tracking-normal font-extrabold opacity-90 lg:text-left ${hovered ? 'text-black' : 'text-white'}`}>Free Shipping over ₵500 and 15 Day returns</p>
          </div>
          <nav className='flex items-center justify-between mx-5 pt-2'>
            <div>
              <Image className='w-30 cursor-pointer' imgSrc={`${hovered ? logoBlack : logoWhite}`}/>
            </div>
            <div className='flex justify-center gap-5 mr-3 cursor-pointer'>
              <IoIosSearch className={`font-bold font-inter text-xl ${hovered ? 'text-black' : 'text-white'}`}/>
              <div className='relative'>
                <IoBagOutline className={`font-inter font-bold text-xl ${hovered ? 'text-black' : 'text-white'}`}/>
                <span className='absolute right-0 bottom-0 text-[10px] text-black font-inter font-semibold rounded-full w-4.5 h-4.5 flex bg-white border !border-gray-100 items-center justify-center transform translate-x-1/3 translate-y-[5px]'>0</span>
              </div>
            </div>
          </nav>
        </div>

        <div className='absolute flex flex-col gap-1 mx-7 inset-0 h-80 bottom-0 left-0 mt-20 z-10 translate-y-[97%] lg:translate-y-[10%] sm:items-center lg:items-start lg:justify-center lg:text-center'>
          <h3 className='max-w-full text-white text-[27px] md:text-[30px] font-semibold font-w-500 line-clamp-3 leading-[100%] font-sync uppercase text-center'>
            <p>Grace in Motion</p>
          </h3>
          <div className='mb-2 text-[13px] md:text-[16px] text-center text-white leading-tight font-semibold whitespace-nowrap'>
            <p className='leading-tight sm:leading-7 font-inter'>Sculpt your strength with every stretch, pose, and movement</p>
          </div>
          <CustomButton
            width="30"
            height="11"
            text="Shop Women"
           />
        </div>
      </div>
    </>
  )
}

export default Navbar;