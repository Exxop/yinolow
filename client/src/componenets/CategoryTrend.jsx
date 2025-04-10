import React from 'react';
import { Link } from "react-router-dom";
import ImageBox from './designLayouts/ImageBox';
// import { categoryWomen, products } from "../assets/index";
import CustomButton from './designLayouts/CustomButton';

const CategoryTrend = ({ collections }) => {
  return (
    <div className='w-max min-h-[400px] pl-5 space-x-5 flex overflow-x-auto whitespace-nowrap'>
    {collections?.map((product, index) => (
      <div key={index} className='group relative h-[500px] w-[400px]  cursor-pointer overflow-hidden'>
        <ImageBox
          imgSrc={product.img[0]}
          className='block w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105 origin-center'
        />
        {/* <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent group-hover:from-transparent group-hover:via-transparent group-hover:to-transparent'></div> */}
        <div className='h-[90px] items-cente absolute inset-0 left-8 transform translate-y-[370px]'>
          <p className='text-white text-[30px] capitalize font-sync font-bold '>{product.collections}</p>
          <Link>
            <CustomButton text='Show Now' width='20' height='20'/>
          </Link>
        </div>
      </div>
     
    ))}
  </div>
  );
};

export default CategoryTrend;