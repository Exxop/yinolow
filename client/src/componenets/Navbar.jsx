import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import ImageBox from './designLayouts/ImageBox';
import CustomButton from './designLayouts/customButton'
import { logoBlack, logoWhite, FirstBanner} from '../assets';
import { IoBagOutline } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";


// object-[center_60%]

const Navbar = () => {
  const [hovered, setHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handScroll = () => {
      // Check if the user has scrolled down a certain amount (pixels)
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Add the event listener when the component mounts
    window.addEventListener('scroll', handScroll);

    return () => {
      window.removeEventListener('scroll', handScroll);
    }
    
  },[]);


  return (
    <>
      <div className='w-full h-130 bg-white top-0 z-50 border-b-[1px] border-gray-200 mb-5'>
        {/* Home Banne  */}
        <div className='banner-container absolute h-130 inset-0 w-full bg-center z-0'>
          <ImageBox className='bg-center object-cover h-131 sm:scale-100 md:scale-158 md:object-bottom lg:scale-100' imgSrc={FirstBanner} />
        </div>

        {/* APP lOGO  */}
        <div className={`w-full transition-colors duration-100 z-50 ${hovered ? 'bg-white' : 'bg-transparent'}`}
          onMouseOver={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* <div className='w-full text-[11px] font-bold mx-5'>
            <p className={`pt-1.5 text-[8px] sm:text-[10px] font-inter text-center tracking-normal font-extrabold opacity-90 lg:text-left ${hovered ? 'text-black' : 'text-white'}`}>Free Shipping over ₵500 and 15 Day returns</p>
          </div> */}

          {/* NAVAGIATION PANEL */}
          <nav className={`fixed top-0 py-5 flex items-center justify-between pl-5 pr-5 z-10 w-full ${(scrolled || hovered) ? 'bg-white' : 'bg-transparent'}`}>
            {/* APP LOGO  */}
            <div className='flex items-center justify-center gap-5'>
              <Link>
                <ImageBox className='w-30 cursor-pointer' imgSrc={`${(scrolled || hovered) ? logoBlack : logoWhite}`}/>
              </Link>
              <div className={`hidden lg:flex items-center justify-center gap-4 text-[12px] font-inter font-bold opacity-89 ${(scrolled || hovered) ? 'text-black' : 'text-white'}`}>
                <Link>
                  <p>Women</p>
                </Link>
                <Link>
                  <p>Men</p>
                </Link>
              </div>
            </div>

            <div className='flex justify-center gap-5 mr-3 cursor-pointer'>
              <IoIosSearch className={`font-bold font-inter text-xl ${(scrolled || hovered) ? 'text-black' : 'text-white'}`}/>
              <div className='relative'>
                <IoBagOutline className={`font-inter font-bold text-xl ${(scrolled || hovered) ? 'text-black' : 'text-white'}`}/>
                <span className='absolute right-0 bottom-0 text-[10px] text-black font-inter font-semibold rounded-full w-4.5 h-4.5 flex bg-white border !border-gray-100 items-center justify-center transform translate-x-1/3 translate-y-[5px]'>0</span>
              </div>
            </div>
          </nav>
        </div>

        <div className='absolute flex flex-col gap-1 mx-7 inset-0 h-80 bottom-0 left-0 mt-20 z-10 translate-y-[97%] lg:translate-y-[10%] sm:items-center lg:items-start lg:justify-center lg:text-center'>
          <h3 className='max-w-full text-white text-[20px] sm:text-[27px] md:text-[30px] font-semibold font-w-500 line-clamp-3 leading-[100%] font-sync uppercase text-center'>
            <p>Grace in Motion</p>
          </h3>
          <div className='mb-2 text-[12.3px] sm:text-[13px] md:text-[16px] text-center text-white leading-tight font-semibold sm:whitespace-nowrap'>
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