import React, { useEffect, useState } from 'react';
import { products } from '../assets';
import NewProductCard from './NewProductCard';
import { Swiper, SwiperSlide } from 'swiper/react'; 

// import required modules
import { FreeMode, Parallax } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


const WeekTrend = () => {
    const [spaceBetweenValue, setSpaceBetweenValue] = useState(0); 
    
    useEffect(() => {
      console.log('useEffect ran');
      const handleResize = () => {
        const width = window.innerWidth;
        console.log('Window width:', width);
        if (width <= 600) {
            setSpaceBetweenValue(15);
            console.log('Mobile');
        } else if (width >= 601 && width < 727) {
            setSpaceBetweenValue(16);
            console.log('small screen');
        } else if (width >= 728 && width < 983) {
            setSpaceBetweenValue(16);
            console.log('Medium screen');
        } else if (width >= 984 && width < 1239) {
            setSpaceBetweenValue(18);
            console.log('Large screen');
        }else if (width >= 1240 && width < 1495) {
            setSpaceBetweenValue(19);
            console.log('X Large screen');
        }else {
            setSpaceBetweenValue(19);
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
        <div className='w-full px-5 overflow-auto flex scrollbar-hide'>
            <Swiper
                key={spaceBetweenValue}
                spaceBetween={spaceBetweenValue}
                draggable={true}
                freeMode={true}
                parallax={true}
                modules={[FreeMode, Parallax]}
                className="!overflow-visible"
                onSwiper={(swiper) => console.log(swiper)}
                grabCursor={true} // Disable grab cursor
                simulateTouch={false} // Disable touch and drag behavior
                touchMoveStopPropagation={false} // Prevents touch move from affecting other elements
                touchStartPreventDefault={false} // Prevent default touch events
            >
                {products?.map((product, index) => (
                    <SwiperSlide key={index} className='!w-auto'>
                      <div className='grid grid-rows-1'>
                          <NewProductCard product={product} index={index} />
                      </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default WeekTrend;
