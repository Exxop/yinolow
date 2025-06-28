import React, { useEffect, useState } from 'react'
import NewProductCard from './NewProductCard'
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { TfiLayoutGrid2Alt } from "react-icons/tfi";
import useIsMobile  from "../lib/helpers/screenDetection"
// import { Skeleton } from '@mui/material';


const TrendingProducts = ({ products, onProductClick, isLoading }) => {
    const [loading, setLoading] = useState(true);
    const [layout, setLayout] = useState('four'); // default to 2-column
    const isMobile = useIsMobile();

    // Determine when to show only image
    const isGrid = layout == 'two' && isMobile;

    
    
    // useEffect(() => {
    //       const timer = setTimeout(() => {
    //         setLoading(true);
    //       }, 100); // simulate loading for 1.5 seconds
    //       return () => clearTimeout(timer);
    // }, []);

  return (
    <div className='relative mt-1'>
        <div 
        className={`
            mt-5
            grid 
            lg:gap-y-5 
            sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3
            max-w-[1440px] 
            transition-all duration-500 
            ${layout === 'four' ? 'grid-cols-2 gap-x-5' 
                               : 'grid-cols-4 gap-x-2 gap-y-1'}
          `}
        
        >

          {(isLoading ? Array.from({ length: 16 }) : products).map((product, index) => (
            <NewProductCard
              key={index}
              index={index}
              product={isLoading ? undefined : product}
              isLoading={isLoading}
              grid={isGrid}
              onClick={() => onProductClick(product)} // forward click event
              wrapperClass='
              w-full 
              aspect-[4/5]
              '
            
            />))}
       
          {/* {products.map((product, index) => (
              <NewProductCard 
                  key={index}
                  index={index}
                  product={product}
                  isLoading={loading}
                  grid={isGrid}
                  onClick={() => onProductClick(product)} // forward click event
                  wrapperClass='
                  w-full 
                  aspect-[4/5]
                  '
              />
          ))} */}
        
        </div>


        {/* Toggle layout control with sliding background */}
        <div className="block sm:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
            <div className="relative flex p-1 bg-white border-[0.5px] border-gray-300 rounded-full shadow-md w-fit">
            <div
            className={`bg-gray-500 absolute top-1 left-1 w-7 h-7 rounded-full shadow-md transition-transform duration-300 ${
              layout === 'four' ? 'translate-x-full' : 'translate-x-0'
            }`}
          ></div>
                    <button
                        onClick={() => setLayout('two')}
                        className="relative z-10 w-7 h-7  flex items-center justify-center text-[12px] text-black-700 opacity-50"

                    >
                        <TfiLayoutGrid4Alt />
                    </button>

                    <button
                        onClick={() => setLayout('four')}
                        className="relative z-10 w-7 h-7  flex items-center justify-center text-[12px] text-black-700 opacity-50"

                    >
                    <TfiLayoutGrid2Alt />

                    </button>
                </div>
        </div>

    </div>
  )
}

export default TrendingProducts