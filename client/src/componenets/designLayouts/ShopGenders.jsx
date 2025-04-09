
import React from 'react';
import { Link } from "react-router-dom";



const ShopGenders = () => {
  return (
    <div className='flex justify-between items-center mx-5 mb-5'>
        <div>
            <p className='text-[15px] text-black font-bold font-inter'>Shop</p>
            <div className='font-sync capitalize font-semibold text-[20px] text-black leading-tight md:leading-8'>
                <p>NEW THIS WEEK</p>
            </div>
            <div className='flex justify-center w-40 py-1 text-[11px] text-center text-black font-inter font-bold border border-gray-300 rounded-full'>
                <button className='py-1 px-4 cursor-pointer hover:bg-gray-300 hover:rounded-full'>Women's</button>
                <button className='py-1 px-4 hover:bg-gray-300 hover:rounded-full  cursor-pointer'>Men's</button>
            </div>
        </div>
        <div className='text-[12px] font-inter text-white py-2 px-4 font-semibold bg-black transition-all rounded-full hover:opacity-80 border-2 cursor-pointer'>
            <Link>
                <p>Shop All</p>
            </Link>
        </div>

    </div>
  )
}

export default ShopGenders;