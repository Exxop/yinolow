import React from 'react';
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, FreeMode } from 'swiper/modules';

import ImageBox from './designLayouts/ImageBox';
import CustomButton from './designLayouts/CustomButton';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const CategoryTrend = ({ collections }) => {
  return (
  //   <div className='w-max min-h-[400px] pl-5 mb-5 space-x-5 flex overflow-x-auto whitespace-nowrap z-3'>
  //   {collections?.map((product, index) => (
  //     <div key={index} className='group relative h-[500px] w-[400px] cursor-pointer overflow-hidden z-3'>
  //       <ImageBox
  //         imgSrc={product.img[0]}
  //         className='block w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 origin-center'
  //       />
  //       {/* <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent group-hover:from-transparent group-hover:via-transparent group-hover:to-transparent'></div> */}
  //       <div className='h-[90px] items-cente absolute inset-0 left-8 transform translate-y-[389px]'>
  //         <p className='text-white text-[30px] capitalize font-sync font-bold '>{product.collections}</p>
  //         <Link>
  //           <CustomButton text='Show Now' padding='px-8'/>
  //         </Link>
  //       </div>
  //     </div>
     
  //   ))}
  // </div>

<div className="w-full px-5 mb-5">
  <Swiper
    modules={[FreeMode]}
    spaceBetween={20}
    slidesPerView={1.2}
    draggable={true}
    freeMode={true}
    
  
    breakpoints={{
      640: { slidesPerView: 1.2 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 2.5 },
      1280: { slidesPerView: 3 },
    }}
    className="z-3"
  >
    {collections?.map((product, index) => (
      <SwiperSlide key={index}>
        <div className='group relative h-[500px] w-full cursor-pointer overflow-hidden z-3'>
          <ImageBox
            imgSrc={product.img[0]}
            className='block w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 origin-center'
          />
          <div className='h-[90px] absolute inset-0 left-8 transform translate-y-[389px]'>
            <p className='text-white text-[30px] capitalize font-sync font-bold'>{product.collections}</p>
            <Link>
              <CustomButton text='Shop Now' padding='px-8' />
            </Link>
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>



  );
};

export default CategoryTrend;