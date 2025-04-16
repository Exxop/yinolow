
import React, { useState } from 'react';
import { Link } from "react-router-dom";


const ShopGenders = ({ text, gender1, gender2 }) => {
    const [active , setActive] = useState('women');

  return (
    <div className='flex justify-between sm:items-center px-5 mb-5 m:bg-rose-400 sm:bg-blue-300 md:bg-yellow-300 lg:bg-gray-200 xl:bg-red-800'>
      {/* <div className='flex justify-between sm:items-center bg-white px-5 mb-5 z-30'>  */}
        <div>
            <p className='text-[13px] sm:text-[15px] text-black font-bold font-inter'>Shop</p>
            <div className='font-sync capitalize font-semibold text-[20px] sm:text-[18px] md:text-[20px] text-black leading-6 sm:leading-8'>
                <p>{text}</p>
            </div>

            {/* <div className='flex px-1 w-40 items-center h-8.5 text-[10px] md:text-[11px] lg:text-[11px] text-center text-black font-inter font-bold border border-gray-300 rounded-full cursor-pointer'></div> */}

            
            <div className='relative flex px-1 w-34  md:w-39 items-center h-8.5 text-[10px] md:text-[11px] lg:text-[11px] text-center text-black font-inter font-bold border border-gray-300 rounded-full cursor-pointer overflow-hidden'>
                <div
                    className="absolute top-[2px] left-[2px] h-[calc(100%-4px)] w-[50%]  bg-gray-300 rounded-full transition-transform duration-500 ease-in-out"
                    style={{
                    transform: active === 'men' ? 'translateX(calc(100% - 4px))' : 'translateX(0%)',
                    
                    }}
                ></div>

                <div className="relative flex w-28 items-center justify-between text-center">
                    <button
                        onClick={() => setActive('women')}
                        className={`py-1 px-4 text-center font-semibold rounded-full cursor-pointer transition-all duration-300 `}
                    >
                        {gender1}
                    </button>

                    <button 
                        onClick={() => setActive('men')}
                        className={`py-1 ml-1 px-5 text-center md:px-6 font-semibold rounded-full cursor-pointer transition-all duration-300 `}
                    >
                        {gender2}
                    </button>

                </div>
            </div>
        </div>
        <div className='flex items-center justify-center text-[12px] sm:text-[13px] h-8 w-20 font-inter text-white py-4 px-4 font-semibold whitespace-nowrap bg-black transition-all rounded-full hover:opacity-80 cursor-pointer'>
            <Link>
                <p>Shop All</p>
            </Link>
        </div>

    </div>
  )
}

export default ShopGenders;