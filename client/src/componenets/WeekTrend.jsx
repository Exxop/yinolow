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
            setSpaceBetweenValue(10);
        } else if (width >= 600 && width < 727) {
            // setSpaceBetweenValue(16);
            setSpaceBetweenValue(10);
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
        }, 3000); // simulate loading for 1.5 seconds
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className='
        w-full
        h-full
        px-5 
        overflow-x-auto 
        flex 
        scrollbar-hide 
        ' 
        >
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
                        // <SwiperSlide key={index} className="min-w-[200px] max-w-[250px] max-h-[314px]">
                        
                        <SwiperSlide key={index} className="!w-auto flex items-start min-h-fit h-fit">
                        <div className="grid grid-rows-1">
                            <NewProductCard 
                                product={product} 
                                index={index} 
                                onOpen={() => onProductClick(product)}
                                isLoading={loading}
                                wrapperClass='
                                w-[199px] h-[249px]
                                sm:w-[222px] sm:h-[280px]
                                md:w-[249px] md:h-[314px]
                                '

                                // wrapperClass='
                                // w-[197px]
                                // sm:w-[222px]
                                // md:w-[249px]
                                // aspect-[3/4]  // Or whatever ratio works for you
                                // max-h-[314px]  // Optional cap
                                // '
                            />
                        </div>
                        </SwiperSlide>
                    ))}
            </Swiper>
        </div>
    );
};

export default WeekTrend;
