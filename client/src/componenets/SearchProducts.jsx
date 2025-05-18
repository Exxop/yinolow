import React from 'react'
import { products } from '../assets';
import TrendingProducts from './TrendingProducts'

const SearchProducts = ({ onProductClick }) => {

    const handleClick = (product) => {
        onProductClick(product); // this handles both: open product + close overlay
    };

  return (
    <div className='bg-white p-5'>

        <div className='bg-blue'>
            <div>
                <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full font-inter text-[13.5px] py-2 border-b border-gray-300  !outline-none  text-gray-700
                    placeholder:font-inter placeholder:text-[13.5px]
                    "
                />
            </div>
            <div className='searches mt-7 grid grid-cols-2 pb-4 border-b border-gray-300'>
                <div >
                    <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 uppercase'>
                        Popular searches
                    </h3>
                    <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px]'>
                        <li>Revive Legging</li>
                        <li>Core Tee</li>
                        <li>Push Tank</li>
                        <li>Amplify Contour Legging Tee</li>

                    </ul>
                </div>
                <div>
                    <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 uppercase'>Recent searches</h3>
                    <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px]'>
                        <li>Leggings</li>
                        <li>Core Tee</li>
                        <li>Push Tank</li>
                        <li>Amplify Contour Legging Tee</li>
                    </ul>
                </div>
            </div>  
        </div>
        <div className='mt-4'>
            <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 uppercase'>
                Trending Products
            </h3>
            <TrendingProducts products={products} onProductClick={onProductClick}/>
        </div>
    
    </div>
  )
}

export default SearchProducts