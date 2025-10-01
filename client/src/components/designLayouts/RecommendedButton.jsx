import React, { useState } from 'react'

// onTabChange, activeTab
const RecommendedButton = ({text, button1, button2, active, setActive }) => {
  const [activeTab, setActiveTab] = useState('recommended');
     
  return (
    // <div className='flex justify-between sm:items-center px-5 mb-5 m:bg-rose-400 sm:bg-blue-300 md:bg-yellow-300 lg:bg-gray-200 xl:bg-red-800'>
    //     <div>
    //         <div className='font-sync uppercase font-bold text-[11.8px] sm:text-[11.8px] md:text-[13.1px] text-black leading-6 sm:leading-8'>
    //                 <p>{text}</p>
    //         </div>
    //         <div className='relative flex px-1 w-34  md:w-39 items-center h-8.5 text-[10px] md:text-[11px] lg:text-[11px] text-center text-black font-inter font-bold border border-gray-300 rounded-full cursor-pointer overflow-hidden'>
    //             <div
    //                 className="absolute top-[2px] left-[2px] h-[calc(100%-4px)] w-[50%]  bg-gray-300 rounded-full transition-transform duration-500 ease-in-out"
    //                 style={{
    //                 transform: active === 'recently Viewed' ? 'translateX(calc(100% - 4px))' : 'translateX(0%)',
                    
    //                 }}
    //             ></div>

    //             <div className="relative flex w-28 items-center justify-between text-center">
    //                 <button
    //                     onClick={() => setActive('recommended')}
    //                     className={`py-1 px-4 text-center font-semibold rounded-full cursor-pointer transition-all duration-300 `}
    //                 >
    //                     {button1}
    //                 </button>

    //                 <button 
    //                     onClick={() => setActive('recently viewed')}
    //                     className={`py-1 ml-1 px-5 text-center md:px-6 font-semibold rounded-full cursor-pointer transition-all duration-300 `}
    //                 >
    //                     {button2}
    //                 </button>

    //             </div>
    //         </div>

    //     </div>

        
    // </div>

    <div className="flex justify-between sm:items-center px-5 mb-4">
      <div>
        {/* Title Text */}
        <div className="font-proximanova uppercase font-extrabold tracking-wide text-[11.8px] sm:text-[11.8px] md:text-[13.1px] text-black leading-6 sm:leading-8">
          <p className='m-0'>{text}</p>
        </div>

        {/* Toggle Button */}
        <div className="relative flex w-63 md:w-70 h-7.5 lg:h-8.5 border border-gray-300 rounded-full overflow-hidden text-[9px] md:text-[10px] font-inter">
          {/* Active Background */}
          <div className="absolute top-[2px] left-[2.5px] h-[calc(100%-4px)] w-[calc(50%-5px)] bg-gray-300 rounded-full transition-transform duration-500 ease-in-out"
            style={{
                transform: active === 'recently viewed' ? 'translateX(calc(100% + 4px))' : 'translateX(0)',
            }}
            ></div>

          {/* Buttons */}
          <div className="relative flex w-full z-10">
            <button
              onClick={() => setActive('recommended')}
              className="flex-1 py-1 text-center rounded-full transition-all duration-300 cursor-pointer"
            >
              {button1}
            </button>
            
            <button
              onClick={() => setActive('recently viewed')}
             
              className="flex-1 py-1 text-center rounded-full transition-all duration-300 cursor-pointer"
            >
              {button2}
            </button>
          </div>
        </div>
      </div>
    </div>


  )
}

export default RecommendedButton