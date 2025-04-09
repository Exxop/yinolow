
import React, { useState } from 'react'
// import Image from './designLayouts/Image';
// import { FaPlus } from "react-icons/fa6";

import { products } from '../assets';
import NewProductCard from './ProductCard';
import Carousel from 'react-multi-carousel';


const WeekTrend = () => {

    const responsivess = {
        xxl: {
            // the naming can be any, depends on you.
            breakpoint: { max: 1496},
            items: 5,
          },
        xl: {
          // the naming can be any, depends on you.
          breakpoint: { max: 1240},
          items: 5,
        },
        lg: {
          breakpoint: { max: 984 },
          items: 4,
        },
        md: {
          breakpoint: { max: 728 },
          items: 2,
        },
        sm: {
            breakpoint: { max: 600 },
            items: 2,
          },
        
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1,
        },
    };

    const responsive = {
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 6,
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 5,
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 3,
        }
    };
    
    
        return (
            <div className='w-63 border-gray-800 mx-5 m-5 relative'>
                <Carousel responsive={responsive}>
                    {products?.map((product, index) => (
                        <NewProductCard product={product} index={index} />
                    ))}
                </Carousel>
            </div>
        )
    
}

export default WeekTrend;