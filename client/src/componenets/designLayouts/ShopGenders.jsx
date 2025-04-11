
import React from 'react';
import { Link } from "react-router-dom";


const ShopGenders = ({ text }) => {
  return (
    <div className='flex justify-between sm:items-center px-5 mb-5 sm:bg-red-600 md:bg-amber-300  lg:bg-blue-500'>
        <div>
            <p className='text-[13px] sm:text-[15px] text-black font-bold font-inter'>Shop</p>
            <div className='font-sync capitalize font-semibold text-[17px] sm:text-[20px] text-black leading-6 sm:leading-8'>
                <p>{text}</p>
            </div>
            <div className='flex justify-center w-35 sm:w-40 h-8 py-1 text-[11px] sm:text-[12px] text-center text-black font-inter font-bold border border-gray-300 rounded-full'>
                {/* <button className='py-1 px-4 cursor-pointer hover:bg-gray-300 hover:rounded-full'>Women's</button>
                <button className='py-1 px-4 hover:bg-gray-300 hover:rounded-full  cursor-pointer'>Men's</button> */}
                <button className='py-1 px-4 cursor-pointer hover:bg-gray-300 hover:rounded-full'>Women's</button>
                <button className='py-1 px-4 hover:bg-gray-300 hover:rounded-full  cursor-pointer'>Men's</button>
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