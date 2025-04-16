import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { products } from '../assets';
import MiniProductsCard from './MiniProductsCard';

// Import Swiper.js models
import { Grid, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';


const MiniProducts = () => {
    const [spaceBetweenValue, setSpaceBetweenValue] = useState(0); 

    useEffect(() => {
        console.log('useEffect ran');
        const handleResize = () => {
            const width = window.innerWidth;
            console.log('Window width:', width);
            if (width <= 440){
              setSpaceBetweenValue(8);
            } else if (width >= 441 && width <= 600) {
                setSpaceBetweenValue(8);
                // setSpaceBetweenValue(-18)
                console.log('MObile');
            } else if (width >= 601 && width < 727) {
                setSpaceBetweenValue(10);
                console.log('small screen');
            } else if (width >= 728 && width < 983) {
                setSpaceBetweenValue(12);
                console.log('Medium screen');


            } else if (width >= 984 && width < 1239) {
                // setSpaceBetweenValue(12);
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
    <div className='px-5 overflow-x-auto scrollbar-hide'>
      <Swiper
        key={spaceBetweenValue}
        // key={`${spaceBetweenValue}`}
        spaceBetween={spaceBetweenValue}
        draggable={true}
        // slidesPerView={'auto'} // Enable horizontal scrolling of slides

        freeMode={true}
      //   grid={{
      //     rows: 2,
      //     fill: 'row', // Ensure items fill rows first
      // }}
        // parallax={true}
        // modules={[Grid, Pagination]}
        // scrollbar={true} 
        // scrollbar={{ draggable: true }}
        
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
        // className="!overflow-visible"
        className="mySwiper"
      >

        
          

        {/* {products?.map((product, index) => (
            <SwiperSlide key={index} className='!w-auto gap-y-1'>
                  <MiniProductsCard product={product} index={index} />
            </SwiperSlide>
        ))} */}

        
        {/* Group products into pairs (columns) for 2 rows */}
        {Array.from({ length: Math.ceil(products.length / 2) }).map((_, i) => (
          <SwiperSlide key={i} className="!w-auto bg-white z-3">
            <div className="grid grid-rows-2  mb-5 overflow-x-auto  md:gap-y-3.5 sm:gap-y-4 z-3">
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
