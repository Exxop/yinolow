
import React from 'react'

const CustomButton = ({ 
  text, 
  textSize='md:text-[11px]', 
  bgColor='bg-white',
  textColor='text-black', 
  // padding='px-2.5', 
  padding='',
  minWidth = 'min-w-[140px]', 
  // paddingY='',
  paddingY='sm:py-3 md:py-3 lg:py-3.5 m:py-3.5', 
  border='none', 
  zIndex='z-100',
  onClick
}) => {
//  leading-[100%]
  return (
    <button
      className={`${padding} ${paddingY} ${bgColor} ${textColor} ${minWidth}  ${border} ${zIndex} ${textSize} font-roboto text-[11px] text-center  transition-all whitespace-nowrap hover:opacity-90 cursor-pointer border-gray-700 uppercase`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

{/* <button
      className={`${padding} ${bgColor} ${textColor}  font-inter text-[11px] sm:${textSize} text-center font-semibold sm:py-3 md:py-3 lg:py-3.5 m:py-3.5  leading-[100%] rounded-full transition-all whitespace-nowrap hover:opacity-90 cursor-pointer`}>
      {text}
  </button> */}

export default CustomButton;