import React from 'react'
import useFetchHook from '../lib/helpers/useFetchHook';
import { useParams } from 'react-router-dom';
import ProductDetailCard from '../componenets/ProductDetailCard';
import { products } from '../assets';
import ImageBox from '../componenets/designLayouts/ImageBox';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode} from 'swiper/modules';

import 'swiper/css';

const ProductDetail = ({}) => {
    const { id }= useParams();
    const product = products.find((p) => p.id === parseInt(id));

    // const { data, loading, error } = useFetchHook(`https://api.escuelajs.co/api/v1/products/${id}`)
    // console.log(data)
  return (
   <div className=' realtive min-h-screen'>
    <Swiper
    grabCursor={true}
    freeMode={true}
    modules={[FreeMode]}
    slidesPerView="auto"
    className="w-full"
    >

      {product.images.map((image, index) => (
        <SwiperSlide key={index} className='!w-[500px] active:cursor-grabbing'>
          <ImageBox imgSrc={image} className='object-cover h-full w-[500px]'/>

        </SwiperSlide>
      ))}
    </Swiper>
     
    <div className='absolute inset-0 bg-white h-[530px] w-[320px] z-1 transform translate-x-[720px] translate-y-[90px] rounded-md'>

    </div>
   </div>
  )
}

export default ProductDetail;