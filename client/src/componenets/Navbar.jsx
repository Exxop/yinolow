import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import ImageBox from './designLayouts/ImageBox';
import CustomButton from './designLayouts/CustomButton'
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
        {/* NAVAGIATION PANEL */}
        <nav className={`fixed top-0 py-5 flex items-center  justify-between px-5 z-10 w-full hover:bg-white  ${(scrolled || hovered) ? 'bg-white border-b border-gray-200' : 'bg-transparent'}`}
        onMouseOver={() => setHovered(true)}
        onMouseOut={() => setHovered(false)}
        >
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
    </>
  )
}

export default Navbar;