import React, { useState } from 'react';
import Image from './designLayouts/Image';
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
          <Image className='bg-center object-cover h-136 sm:scale-100 md:scale-158 md:object-bottom lg:scale-100' imgSrc={FirstBanner} />
        </div>

        <div className={`absolute inset-0 h-20 transition-colors duration-100 z-50 ${hovered ? 'bg-white' : 'bg-transparent'}`}
          onMouseOver={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className='h-10 w-full text-sm lg:flex items-center justify-center bg-orange-50'>
            <p>Free Shipping over 500gh and 15 Day returns</p>
          </div>
          <nav className='flex items-center justify-between mx-4'>
            <div>
              <Image className='w-30 cursor-pointer' imgSrc={`${hovered ? logoBlack : logoWhite}`}/>
            </div>
            <div className='flex justify-center gap-5 mr-3 cursor-pointer'>
              <IoIosSearch className={`font-bold text-xl ${hovered ? 'text-black' : 'text-white'}`}/>
              <IoBagOutline className={`relative font-bold text-xl ${hovered ? 'text-black' : 'text-white'}`}/>
              {/* <div>
              </div> */}
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Navbar;