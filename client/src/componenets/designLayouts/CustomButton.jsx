
import React from 'react'

const CustomButton = ({ text, padding='px-2.5' }) => {

  return (
    <button
      className={`${padding} bg-white text-black font-inter text-[11px] sm:text-[15px] text-center font-semibold py-2.5 leading-[100%] rounded-full transition-all whitespace-nowrap hover:opacity-80`}>
      {text}
    </button>
  );
};

export default CustomButton;