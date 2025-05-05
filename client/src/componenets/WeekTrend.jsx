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
import useFetchHook from '../lib/helpers/useFetchHook';


const WeekTrend = ({ onProductClick }) => {
    const [spaceBetweenValue, setSpaceBetweenValue] = useState(0);
    const [loading, setLoading] = useState(true);

    // const { data, loading, error } = useFetchHook(`https://api.escuelajs.co/api/v1/products/`)
    // console.log(data);

    useEffect(() => {
      console.log('useEffect ran');
      const handleResize = () => {
        const width = window.innerWidth;
        console.log('Window width:', width);
        if (width < 600) {
            // setSpaceBetweenValue(-35);
            setSpaceBetweenValue(-45);
        } else if (width >= 600 && width < 727) {
            // setSpaceBetweenValue(16);
            setSpaceBetweenValue(-10);
        } else if (width >= 727 && width < 983) {
            setSpaceBetweenValue(16);
        } else if (width >= 984 && width < 1239) {
            setSpaceBetweenValue(18);
        }else if (width >= 1240 && width < 1495) {
            setSpaceBetweenValue(19);
        }else {
            setSpaceBetweenValue(19);
        }
      };

      handleResize();
      window.addEventListener('resize', handleResize);

      return () => {
          window.removeEventListener('resize', handleResize);
        //   console.log('resize listener removed');
      };
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
          setLoading(false);
        }, 300000); // simulate loading for 1.5 seconds
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className='w-full px-5 overflow-auto flex scrollbar-hide'>
            <Swiper
                key={spaceBetweenValue}
                spaceBetween={spaceBetweenValue}
                draggable={true}
                freeMode={true}
                modules={[FreeMode, Parallax]}
                className="!overflow-visible"
                slidesPerView="auto"
               
            >
                {products
                    ?.filter((product) => product?.images?.length > 0)
                    .map((product, index) => (
                        <SwiperSlide key={index} className="min-w-[200px] max-w-[250px]">
                        <div className="grid grid-rows-1">
                            <NewProductCard 
                                product={product} 
                                index={index} 
                                onOpen={() => onProductClick(product)}
                                isLoading={loading}
                            />
                        </div>
                        </SwiperSlide>
                    ))}
            </Swiper>
        </div>
    );
};

export default WeekTrend;
