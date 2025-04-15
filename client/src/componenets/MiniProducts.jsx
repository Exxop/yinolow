import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { products } from '../assets';
import MiniProductsCard from './MiniProductsCard';

// Import Swiper.js models
import { FreeMode, Parallax } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';


const MiniProducts = () => {
    const [spaceBetweenValue, setSpaceBetweenValue] = useState(0); 

    useEffect(() => {
        console.log('useEffect ran');
        const handleResize = () => {
            const width = window.innerWidth;
            console.log('Window width:', width);
            if (width <= 600) {
                setSpaceBetweenValue(4);
                console.log('MObile');
            } else if (width >= 601 && width < 727) {
                setSpaceBetweenValue(10);
                console.log('small screen');
            } else if (width >= 728 && width < 983) {
                setSpaceBetweenValue(12);
                console.log('Medium screen');


            } else if (width >= 984 && width < 1239) {
                setSpaceBetweenValue(12);
                console.log('Large screen');

            }else if (width >= 1240 && width < 1495) {
                setSpaceBetweenValue(12);
                console.log('X Large screen');
            }else {
                setSpaceBetweenValue(20);
                console.log('2 Extra Large');
            }
        };
    
        handleResize();
        window.addEventListener('resize', handleResize);
    
        return () => {
            window.removeEventListener('resize', handleResize);
            console.log('resize listener removed');
        };
    }, []);

  return (
    <div className='mb-5 px-5 overflow-x-auto scrollbar-hide z-3'>
      <Swiper
        key={spaceBetweenValue}
        spaceBetween={spaceBetweenValue}
        draggable={true}
        freeMode={true}
        parallax={true}
        modules={[FreeMode, Parallax]}
        
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
        className="!overflow-visible"
        grabCursor={true} // Disable grab cursor
        simulateTouch={false} // Disable touch and drag behavior
        touchMoveStopPropagation={false} // Prevents touch move from affecting other elements
        touchStartPreventDefault={false} // Prevent default touch events
      >
        {/* Group products into pairs (columns) for 2 rows */}
        {Array.from({ length: Math.ceil(products.length / 2) }).map((_, i) => (
          <SwiperSlide key={i} className="!w-auto bg-white z-3">
            <div className="grid grid-rows-2 md:gap-y-3.5 sm:gap-y-4 z-3">
              <MiniProductsCard product={products[i * 2]} index={i * 2} />
              {products[i * 2 + 1] && (
                <MiniProductsCard product={products[i * 2 + 1]} index={i * 2 + 1} />
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MiniProducts;
