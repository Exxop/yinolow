import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
// import ImageBox from './designLayouts/ImageBox';
// import { blackLogo, whiteLogo } from '../assets';
// import { IoBagOutline } from "react-icons/io5";
// import { IoIosSearch } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { PiBagSimpleBold } from "react-icons/pi";
import { useSearch } from '../lib/hooks/useSearch';
import { useCart } from '../lib/hooks/useCart';
import { useSelector, useDispatch } from 'react-redux';
// import { useSearch } from '../context/SearchContext';




const Navbar = () => {
  const dispatch = useDispatch();
  const { openSearch } = useSearch();
  const { openCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const cartItems = useSelector((state) => state.cart.cartItems);
  
  // const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);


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
        <nav className={`fixed top-0 py-5 flex items-center justify-between px-5 z-100 w-full hover:bg-white  ${(scrolled || hovered) ? 'bg-white border-b border-gray-200' : 'bg-transparent'}`}
        onMouseOver={() => setHovered(true)}
        onMouseOut={() => setHovered(false)}
        >
          {/* APP LOGO  */}
          <div className='NAVLOGO flex items-center justify-center gap-5'>
          <Link to={'/'}>
            <div className="relative w-fit h-fit">
              <h1
                className={`text-2xl font-bebas tracking-wide leading-none uppercase scale-y-75 ${
                  scrolled || hovered ? 'text-black' : 'text-white'
                }`}
              >
                Yinolow
              </h1>
            </div>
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
            <button
            // onClick={onSearchClick}
              onClick={openSearch}
              aria-label="Open search"
              className={`font-extrabold font-inter text-xl cursor-pointer ${(scrolled || hovered) ? 'text-black' : 'text-white'}`}
            >
               <IoSearch  />
            </button>
           
            <div className='relative'
            onClick={openCart}
            >
              <PiBagSimpleBold  className={`font-inter font-extrabold text-xl ${(scrolled || hovered) ? 'text-black' : 'text-white'}`}/>
              <span className='absolute right-0 top-1 text-[10px] text-black font-inter font-bold rounded-full w-4.5 h-4.5 flex bg-white border !border-gray-300 items-center justify-center transform translate-x-1/3 translate-y-[5px]'>{cartItems.length}</span>
            </div>
          </div>
        </nav>
    </>
  )
}

export default Navbar;