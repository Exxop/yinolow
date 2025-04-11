import React from 'react'
// import { Swiper, SwiperSlide } from 'swiper/react';
import { products } from '../assets';
import MiniProductsCard from './MiniProductsCard';

// import required modules
// import { FreeMode, Parallax } from 'swiper/modules';
// import 'swiper/css';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


const MiniProducts = () => {
  return (
    <div className='mb-5 px-5 overflow-auto'>
        <div className='grid grid-rows-2 auto-cols-max gap-x-2.5 gap-y-2.5 mini-products'>
            <Swiper
            >


                {products?.map((product, index) => (
                    <SwiperSlide>
                        <MiniProductsCard product={product} index={index}/>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    </div>
  )
}

export default MiniProducts;