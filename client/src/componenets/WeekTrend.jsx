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
                spaceBetween={30}
                // slidesPerView={3}
                draggable={true}
                freeMode={true}
                parallax={true}
                modules={[FreeMode, Parallax]}
                className="mySwiper"
                // breakpoints={{
                //   0: {
                //     slidesPerView: 2,
                //     spaceBetween: 65,
                //   },
                //   400: {
                //     slidesPerView: 2,
                //     spaceBetween: 30,
                //   },
                //   500: {
                //     slidesPerView: 3,
                //     spaceBetween: 130,
                //   },
                //   600: {
                //     slidesPerView: 3,
                //     spaceBetween: 100,
                //   },
                //   750: {
                //     slidesPerView: 3,
                //     spaceBetween: 50,
                //   },
                //   800: {
                //     slidesPerView: 3,
                //     spaceBetween: 5,
                //   },
                //   900: {
                //     slidesPerView: 4,
                //     spaceBetween: 5,
                //   },

                // }}
                breakpoints={{
                  0: {
                    slidesPerView: 2,  // Shows 2 items on smaller screens
                    spaceBetween: 15,  // Smaller space between items
                  },
                  400: {
                    slidesPerView: 2,
                    spaceBetween: 25,  // Increase space as screen size grows
                  },
                  500: {
                    slidesPerView: 3,
                    spaceBetween: 40,  // Moderate space between 3 items
                  },
                  600: {
                    slidesPerView: 3,
                    spaceBetween: 50,  // More space for 3 items
                  },
                  750: {
                    slidesPerView: 4,  // Switch to 4 items
                    spaceBetween: 60,  // Larger space between 4 items
                  },
                  800: {
                    slidesPerView: 4,
                    spaceBetween: 130,  // Even more space between 4 items
                  },
                  1000: {
                    slidesPerView: 4,  // 5 items on larger screens
                    spaceBetween: 100, // More space between items
                  },
                  1100: {
                    slidesPerView: 5,  // 5 items on larger screens
                    spaceBetween: 150, // More space between items
                  },
                  1280: {
                    slidesPerView: 5,  // 6 items on extra-large screens
                    spaceBetween: 80, // Maximum space between items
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
