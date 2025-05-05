import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { products } from '../assets';
import MiniProductsCard from './MiniProductsCard';

// Import Swiper.js models
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/grid';
import { Link } from 'react-router-dom';




const MiniProducts = () => {
    const [spaceBetweenValue, setSpaceBetweenValue] = useState(0); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log('useEffect ran');
        const handleResize = () => {
            const width = window.innerWidth;
            console.log('Window width:', width);
            if (width <= 440){
              setSpaceBetweenValue(8);
            } else if (width >= 441 && width <= 600) {
                setSpaceBetweenValue(8);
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

    useEffect(() => {
            const timer = setTimeout(() => {
              setLoading(false);
            }, 3000); // simulate loading for 1.5 seconds
            return () => clearTimeout(timer);
    }, []);
 
  return ( 
     // testing old self
    <div className={`px-5 overflow-hidden scrollbar-hide z-10`}>
      <Swiper
          key={spaceBetweenValue}
          spaceBetween={spaceBetweenValue}
          draggable={true}
          freeMode={true}
          modules={[FreeMode]}
          // className="!overflow-visible"
          className="mySwiper" // testing old self
          slidesPerView="auto"
        >

          
      
           {Array.from({ length: Math.ceil(products.length / 2) }).map((_, i) => (
          <SwiperSlide key={i}  className="!w-auto bg-white z-10">
            <div className="grid grid-rows-2 md:gap-y-3.5 sm:gap-y-4 z-3 cursor-pointer">
              {/* <Link to={`/products/${product.id}/${product.slug}`}>
              </Link> */}
              <MiniProductsCard product={products[i * 2]} index={i * 2} isLoading={loading}/>
              {products[i * 2 + 1] && (
                <MiniProductsCard product={products[i * 2 + 1]} index={i * 2 + 1} isLoading={loading}/>
              )}
            </div>
          </SwiperSlide>
          ))}
      </Swiper>
    </div>
    
  );
};

export default MiniProducts;
