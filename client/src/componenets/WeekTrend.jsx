import React, { useState } from 'react';
import { products } from '../assets';
import NewProductCard from './ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react'; // Make sure to import SwiperSlide correctly

// import required modules
import { FreeMode, Parallax } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


const WeekTrend = () => {

    return (
        <div className='w-full flex'>
            <Swiper
                // spaceBetween={80}
                // slidesPerView={3}
                draggable={true}
                freeMode={true}
                parallax={true}
      
                modules={[FreeMode, Parallax]}
                className="mySwiper"
                breakpoints={{
                  3000: {
                    slidesPerView: 5,
                    spaceBetween: 20,
                  },
                  1496: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                  },
                  

                  1240: {
                    slidesPerView: 5,
                    spaceBetween: 18,
                  },
                  984: {
                    slidesPerView: 4,
                    spaceBetween: 140,
                  },


                  728: {
                    slidesPerView: 4,
                    spaceBetween: 230,
                  },



                  600: {
                    slidesPerView: 3,
                    spaceBetween: 80,
                  },
                  0: {
                    slidesPerView: 2,
                    spaceBetween: 65,
                  },
                }}
                onSwiper={(swiper) => console.log(swiper)}
                grabCursor={true} // Disable grab cursor
                simulateTouch={false} // Disable touch and drag behavior
                touchMoveStopPropagation={false} // Prevents touch move from affecting other elements
                touchStartPreventDefault={false} // Prevent default touch events
            >
                {products?.map((product, index) => (
                    <SwiperSlide key={index}>
                        <NewProductCard product={product} index={index} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default WeekTrend;
