
import React, { useState } from 'react';
import { Link } from "react-router-dom";


const ShopGenders = ({ title, subtitle, buttons = [], info }) => {
  const [active, setActive] = useState(buttons[0]?.value || '');

  return (
    <div className="flex justify-between sm:items-center px-5 mb-5  m:bg-rose-400 sm:bg-blue-300 md:bg-yellow-300 lg:bg-gray-200 xl:bg-red-800">
      <div>
        {/* Title */}
        <p className="text-[13px] sm:text-[15px] text-black font-bold font-inter">{title}</p>

        {/* Subtitle */}
        <div className="font-sync capitalize font-semibold text-[20px] sm:text-[18px] md:text-[20px] text-black leading-6 sm:leading-8">
          <p>{subtitle}</p>
        </div>

        {/* Toggle Switch */}
        <div className="relative flex w-34 md:w-37 items-center h-8 md:h-8.5 text-[10px] md:text-[11px] text-black font-inter font-bold border border-gray-300 rounded-full cursor-pointer overflow-hidden">
          {/* Sliding Background */}
          <div
            className="absolute top-[2px] left-[2px] h-[calc(100%-4px)] w-[calc(50%-4px)] bg-gray-300 rounded-full transition-transform duration-500 ease-in-out"
            style={{
              transform: active === buttons[1]?.value ? 'translateX(calc(100% + 4px))' : 'translateX(0)'
            }}
          ></div>

          {/* Buttons */}
          <div className="relative flex w-full z-10">
            {buttons.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setActive(btn.value)}
                className="flex-1 py-1 text-center font-semibold rounded-full transition-all duration-300"
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info Button */}
      {info && (
        <div className="flex items-center justify-center text-[12px] sm:text-[13px] h-8 w-20 font-inter text-white py-4 px-4 font-semibold whitespace-nowrap bg-black transition-all rounded-full hover:opacity-80 cursor-pointer z-0">
          <Link>
            <p>{info}</p>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ShopGenders;
