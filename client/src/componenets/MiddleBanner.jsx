import React from 'react'
import ImageBox from './designLayouts/ImageBox'
import CustomButton from './designLayouts/CustomButton'


const MiddleBanner = ({ image, propClassName }) => {
  return (
    <div className="w-full px-5 mb-5 z-3">
      <div className="relative overflow-hidden z-3 group">
        <ImageBox 
          imgSrc={image}
          className="w-full h-auto object-cover transition-transform duration-[1500ms] group-hover:scale-105 origin-center"
        />
        
        <div className={`absolute inset-0 flex flex-col px-5 ${propClassName}`}>
          <h3 className="text-white text-center font-sync text-[27px] md:text-[30px] font-bold mb-1 drop-shadow-lg">
            BEST SELLERS
          </h3>

          <div className="space-x-2 md:space-x-2 text-center">
            <CustomButton text="Shop Women" padding="px-9 sm:px-6 md:px-8.5" />
            <CustomButton text="Shop Men" padding="m:px-9 sm:px-6.5 md:px-8.5" />
          </div>
        </div>
      </div>
    </div>
  );
};





export default MiddleBanner;