
import React from 'react'

const CustomButton = ({width, height, text}) => {
  return (
    <button 
    className={`${height && `h-[${height}px]`} ${width && `w-[${width}px]`} bg-white text-black font-inter text-[11px] sm:text-[15px] text-center font-semibold py-2.5 px-7.5 leading-[100%] rounded-full transition-all whitespace-nowrap hover:opacity-80`}>
    {text}
    </button>
  );
};

export default CustomButton;